/**
 * Friends: people who see each other's days (read-only). The link is mutual: one sends an
 * invite by email, the other accepts it in the app.
 *
 *   profiles/{uid}              — { name, email }: shown to the user's friends
 *   invites/{fromUid}_{email}   — { from, fromName, fromEmail, toEmail, createdAt }
 *   users/{uid}/friends/{fid}   — { since }: fid may read uid's days and products
 *   dishShares/{id}             — { from, fromName, to, dish: { name, items, cooked? }, createdAt }: a cooked dish
 *                                 sent to a friend, until they accept or decline it
 *
 * Only accounts with the `friends` custom claim can use it (set in Firebase Auth by hand).
 * A friend's days are kept in an in-memory mirror like the user's own, and in the Firestore
 * offline cache, so friends' days seen once open offline too.
 */
import {
  collection, doc, onSnapshot, setDoc, deleteDoc, writeBatch, query, where,
} from 'firebase/firestore';
import { shallowRef } from 'vue';
import { firestore } from './firebase.js';
import { products } from './store.js';
import { COLLECTION, NAME_COLLATION } from './constants.js';

/**
 * Whether this account may use friends
 */
export const friendsEnabled = shallowRef(false);
/**
 * The user's profile: { name, email }
 */
export const profile = shallowRef({ name: '', email: '' });
/**
 * Friends by name: [{ uid, name, email }]
 */
export const friends = shallowRef([]);
/**
 * The friends list has been loaded once
 */
export const friendsLoaded = shallowRef(false);
/**
 * Invites to the user: [{ id, from, name }]
 */
export const incoming = shallowRef([]);
/**
 * Invites from the user not answered yet: [{ id, toEmail }]
 */
export const outgoing = shallowRef([]);
/**
 * Dishes sent to the user: [{ id, from, fromName, dish }], oldest first
 */
export const incomingDishes = shallowRef([]);
/**
 * Bumped when a friend's days or products change
 */
export const friendRevision = shallowRef(0);

const RETRY_MS = 3000;

let me = null;
let myEmail = '';
const friendIds = shallowRef([]);
const profiles = shallowRef(new Map()); // uid → { name, email }
const profileSubs = new Map(); // uid → unsubscribe
const mirrors = new Map(); // uid → { days: Map, products: Map, ready: Promise, stop() }

export const normalizeEmail = (email) => email.trim().toLowerCase();
/**
 * Name to show for a person: their name, or the email when no name is set
 */
export const displayName = (person) => person?.name?.trim() || person?.email || '…';

const sortFriends = () => {
  friends.value = friendIds.value
    .map((uid) => ({ uid, ...profiles.value.get(uid) }))
    .sort((a, b) => displayName(a).localeCompare(displayName(b), NAME_COLLATION));
};

/**
 * Start after sign-in; does nothing for accounts without the claim
 */
export async function startFriends(user) {
  me = user.uid;
  myEmail = normalizeEmail(user.email ?? '');
  let claims = (await user.getIdTokenResult()).claims;
  // The claim may have been set after the token was issued: ask for a fresh one when online
  if (!claims.friends && navigator.onLine) {
    claims = await user.getIdTokenResult(true).then((r) => r.claims, () => claims);
  }
  if (!claims.friends) {
    return;
  }
  friendsEnabled.value = true;

  onSnapshot(doc(firestore, COLLECTION.PROFILES, me), (snap) => {
    profile.value = { name: '', email: myEmail, ...snap.data() };
    // Friends see the email when no name is set: keep it in the profile
    if (!snap.metadata.fromCache && snap.data()?.email !== myEmail) {
      setDoc(doc(firestore, COLLECTION.PROFILES, me), { email: myEmail }, { merge: true }).catch(console.error);
    }
  }, console.error);

  onSnapshot(collection(firestore, COLLECTION.USERS, me, COLLECTION.FRIENDS), (snap) => {
    const ids = snap.docs.map((d) => d.id);
    for (const [uid, stop] of profileSubs) {
      if (!ids.includes(uid)) {
        stop();
        profileSubs.delete(uid);
        stopMirror(uid);
      }
    }
    friendIds.value = ids;
    for (const uid of ids) {
      if (!profileSubs.has(uid)) {
        watchProfile(uid);
      }
    }
    sortFriends();
    friendsLoaded.value = true;
  }, console.error);

  onSnapshot(query(collection(firestore, COLLECTION.INVITES), where('toEmail', '==', myEmail)), (snap) => {
    incoming.value = snap.docs.map((d) => ({ id: d.id, from: d.data().from, name: d.data().fromName || d.data().fromEmail }));
  }, console.error);

  onSnapshot(query(collection(firestore, COLLECTION.INVITES), where('from', '==', me)), (snap) => {
    outgoing.value = snap.docs.map((d) => ({ id: d.id, toEmail: d.data().toEmail }));
  }, console.error);

  onSnapshot(query(collection(firestore, COLLECTION.DISH_SHARES), where('to', '==', me)), (snap) => {
    incomingDishes.value = snap.docs
      .map((d) => ({ id: d.id, from: d.data().from, fromName: d.data().fromName, dish: d.data().dish, createdAt: d.data().createdAt }))
      .sort((a, b) => a.createdAt - b.createdAt);
  }, console.error);
}

/**
 * Follow a friend's profile. Right after accepting, the link on the friend's side may not have
 * reached the server yet and the read is denied: try again a bit later.
 */
function watchProfile(uid) {
  profileSubs.set(uid, onSnapshot(doc(firestore, COLLECTION.PROFILES, uid), (p) => {
    profiles.value = new Map(profiles.value).set(uid, p.data() ?? {});
    sortFriends();
  }, () => {
    profileSubs.set(uid, () => clearTimeout(retry));
    const retry = setTimeout(() => {
      if (friendIds.value.includes(uid)) {
        watchProfile(uid);
      }
    }, RETRY_MS);
  }));
}

/* ---------- Profile and invites ---------- */

export function saveName(name) {
  profile.value = { ...profile.value, name };
  setDoc(doc(firestore, COLLECTION.PROFILES, me), { name: name.trim(), email: myEmail }, { merge: true }).catch(console.error);
}

/**
 * Send an invite; returns an error translation key, or null when sent
 */
export function invite(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'auth.err.email';
  }
  if (email === myEmail) {
    return 'friends.err.self';
  }
  if (friends.value.some((f) => f.email === email)) {
    return 'friends.err.already';
  }
  setDoc(doc(firestore, COLLECTION.INVITES, `${me}_${email}`), {
    from: me,
    fromName: profile.value.name.trim(),
    fromEmail: myEmail,
    toEmail: email,
    createdAt: Date.now(),
  }).catch(console.error);
  return null;
}

/**
 * Accept an invite: both become friends, then the invite is removed (the writes keep their order offline)
 */
export function accept(invitation) {
  const since = Date.now();
  const batch = writeBatch(firestore);
  batch.set(doc(firestore, COLLECTION.USERS, me, COLLECTION.FRIENDS, invitation.from), { since });
  batch.set(doc(firestore, COLLECTION.USERS, invitation.from, COLLECTION.FRIENDS, me), { since });
  batch.commit().catch(console.error);
  deleteDoc(doc(firestore, COLLECTION.INVITES, invitation.id)).catch(console.error);
}

/**
 * Decline an invite to the user, or cancel one sent by the user
 */
export const dropInvite = (id) => deleteDoc(doc(firestore, COLLECTION.INVITES, id)).catch(console.error);

/**
 * Remove a friend: neither sees the other's days any more
 */
export function removeFriend(uid) {
  const batch = writeBatch(firestore);
  batch.delete(doc(firestore, COLLECTION.USERS, me, COLLECTION.FRIENDS, uid));
  batch.delete(doc(firestore, COLLECTION.USERS, uid, COLLECTION.FRIENDS, me));
  batch.commit().catch(console.error);
}

/* ---------- Dishes sent to friends ---------- */

/**
 * Send a cooked dish to a friend: its name, products and the weight of the whole cooked dish — not how much
 * of it the sender ate
 */
export function shareDish(uid, dish) {
  const sent = { name: dish.name.trim(), items: JSON.parse(JSON.stringify(dish.items)) };
  if (dish.cooked != null) {
    sent.cooked = dish.cooked;
  }
  setDoc(doc(collection(firestore, COLLECTION.DISH_SHARES)), {
    from: me,
    fromName: displayName(profile.value),
    to: uid,
    dish: sent,
    createdAt: Date.now(),
  }).catch(console.error);
}

/**
 * Remove a dish sent to the user (accepted or declined)
 */
export const dropDishShare = (id) => deleteDoc(doc(firestore, COLLECTION.DISH_SHARES, id)).catch(console.error);

/* ---------- Friends' days ---------- */

function mirror(uid) {
  if (mirrors.has(uid)) {
    return mirrors.get(uid);
  }
  const m = { days: new Map(), products: new Map() };
  const listen = (store) => new Promise((resolve) => {
    const stop = onSnapshot(collection(firestore, COLLECTION.USERS, uid, store), (snap) => {
      for (const change of snap.docChanges()) {
        if (change.type === 'removed') {
          m[store].delete(change.doc.id);
        } else {
          m[store].set(change.doc.id, { ...change.doc.data(), id: change.doc.id });
        }
      }
      friendRevision.value += 1;
      resolve();
    }, () => {
      // Denied: the link may not have reached the server yet — start over a bit later
      resolve();
      setTimeout(() => {
        if (mirrors.get(uid) !== m || !friendIds.value.includes(uid)) {
          return;
        }
        stopMirror(uid);
      }, RETRY_MS);
    });
    m.stops = [...(m.stops ?? []), stop];
  });
  m.ready = Promise.all([listen(COLLECTION.DAYS), listen(COLLECTION.PRODUCTS)]);
  mirrors.set(uid, m);
  return m;
}

function stopMirror(uid) {
  mirrors.get(uid)?.stops.forEach((stop) => stop());
  mirrors.delete(uid);
  friendRevision.value += 1;
}

/**
 * Resolves once the friend's days are loaded (from the server or the offline cache)
 */
export const friendReady = (uid) => mirror(uid).ready;

/**
 * The friend's days (copies), recomputed by the caller on friendRevision
 */
export function friendDays(uid) {
  void friendRevision.value;
  return [...mirror(uid).days.values()].map((d) => structuredClone(d));
}

export function friendDay(uid, id) {
  const d = mirror(uid).days.get(id);
  return d ? structuredClone(d) : undefined;
}

/**
 * Catalog products and the friend's own products by id
 */
export function friendProductsById(uid) {
  void friendRevision.value;
  const map = new Map(products.value.filter((p) => p.catalog).map((p) => [p.id, p]));
  for (const [id, p] of mirror(uid).products) {
    map.set(id, p);
  }
  return map;
}

/**
 * Friend by uid, for titles
 */
export const friendByUid = (uid) => friends.value.find((f) => f.uid === uid) ?? { uid };
