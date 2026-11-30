<script setup>
/**
 * Account sheet: name, email, sync status, friends, password reset, logging out
 */
import { computed, nextTick, onMounted, ref } from 'vue';
import { t, getLanguage } from '../js/i18n.js';
import { auth, resetPassword } from '../js/firebase.js';
import { syncState, authErrorKey, logOutAndClear } from '../js/account.js';
import { debounce } from '../js/dom.js';
import { sheets } from '../js/sheets.js';
import {
  friendsEnabled, profile, friends, incoming, outgoing, saveName, invite, accept, dropInvite, removeFriend, displayName,
} from '../js/friends.js';
import AddRow from './AddRow.vue';
import SwipeRow from './SwipeRow.vue';

const dialog = ref(null);
const email = ref('');
const name = ref('');
const inviting = ref(false);
const inviteEmail = ref('');
const inviteError = ref('');
const inviteInput = ref(null);

const status = computed(() => {
  if (!syncState.value.pending) {
    return t('account.synced');
  }
  return syncState.value.online ? t('account.syncing') : t('account.offline');
});

onMounted(() => {
  sheets.account = () => {
    email.value = auth.currentUser?.email ?? '';
    name.value = profile.value.name ?? '';
    inviting.value = false;
    inviteError.value = '';
    dialog.value.showModal();
  };
});

const saveNameSoon = debounce(() => saveName(name.value), 500);

async function startInvite() {
  inviting.value = true;
  inviteEmail.value = '';
  inviteError.value = '';
  await nextTick();
  inviteInput.value?.focus();
}

function sendInvite() {
  const error = invite(inviteEmail.value);
  inviteError.value = error ? t(error) : '';
  if (!error) {
    inviting.value = false;
  }
}

function confirmRemove(friend) {
  if (confirm(t('friends.removeConfirm', { name: displayName(friend) }))) {
    removeFriend(friend.uid);
  }
}

async function reset() {
  try {
    await resetPassword(email.value, getLanguage());
    alert(t('auth.resetSent', { email: email.value }));
  } catch (error) {
    alert(t(authErrorKey(error)));
  }
}

async function logOut() {
  if (!confirm(t(syncState.value.pending ? 'account.logOutPending' : 'account.logOutConfirm'))) {
    return;
  }
  await logOutAndClear();
}

function close() {
  saveNameSoon.flush();
  dialog.value.close();
}
</script>

<template>
  <dialog id="account-dialog" ref="dialog" autofocus tabindex="-1" class="sheet" @close="saveNameSoon.flush()">
    <div class="sheet__head">
      <span />
      <strong>{{ t('account.title') }}</strong>
      <button type="button" class="link link--bold" @click="close">{{ t('action.done') }}</button>
    </div>
    <div class="sheet__body">
      <ul v-if="friendsEnabled" class="group group--form">
        <li class="form-row">
          <input
            id="account-name"
            v-model="name"
            class="form-row__full"
            type="text"
            maxlength="40"
            autocomplete="given-name"
            enterkeyhint="done"
            :placeholder="t('account.name')"
            :aria-label="t('account.name')"
            @input="saveNameSoon"
            @keydown.enter="$event.target.blur()"
          >
        </li>
      </ul>
      <p v-if="friendsEnabled" class="footnote">{{ t('account.nameNote') }}</p>
      <ul :class="['group', { 'group--spaced': friendsEnabled }]">
        <li class="row account__row">
          <span class="row__body">
            <span class="row__title">{{ email }}</span>
            <span class="row__sub">{{ status }}</span>
          </span>
        </li>
      </ul>

      <template v-if="friendsEnabled">
        <p class="group-title">{{ t('friends.title') }}</p>
        <ul id="friends-list" class="group">
          <li v-for="inv in incoming" :key="inv.id" class="row">
            <span class="row__body">
              <span class="row__title">{{ inv.name }}</span>
              <span class="row__sub">{{ t('friends.wantsToAdd') }}</span>
            </span>
            <button type="button" class="link" @click="dropInvite(inv.id)">{{ t('friends.decline') }}</button>
            <button type="button" class="link link--bold" @click="accept(inv)">{{ t('friends.accept') }}</button>
          </li>
          <SwipeRow v-for="f in friends" :key="f.uid" class="row" @delete="confirmRemove(f)">
            <span class="row__body">
              <span class="row__title">{{ displayName(f) }}</span>
              <span v-if="f.name && f.email" class="row__sub">{{ f.email }}</span>
            </span>
          </SwipeRow>
          <SwipeRow v-for="inv in outgoing" :key="inv.id" class="row" :label="t('action.cancel')" @delete="dropInvite(inv.id)">
            <span class="row__body">
              <span class="row__title">{{ inv.toEmail }}</span>
            </span>
            <span class="row__value">{{ t('friends.pending') }}</span>
          </SwipeRow>
          <li v-if="inviting" class="form-row">
            <input
              id="friend-email"
              ref="inviteInput"
              v-model="inviteEmail"
              class="form-row__full"
              type="email"
              inputmode="email"
              autocapitalize="off"
              spellcheck="false"
              enterkeyhint="send"
              :placeholder="t('auth.email')"
              :aria-label="t('auth.email')"
              @keydown.enter.prevent="sendInvite"
            >
            <button type="button" class="link link--bold" @click="sendInvite">{{ t('friends.send') }}</button>
          </li>
          <AddRow v-else :label="t('friends.add')" @add="startInvite" />
        </ul>
        <p v-if="inviteError" class="footnote is-bad" role="alert">{{ inviteError }}</p>
        <p v-else class="footnote">{{ t('friends.note') }}</p>
      </template>

      <ul class="group group--spaced">
        <li><button type="button" class="row row--add" @click="reset">{{ t('account.resetPassword') }}</button></li>
      </ul>
      <p class="footnote">{{ t('account.resetNote') }}</p>
      <button type="button" class="btn btn--danger btn--block" @click="logOut">{{ t('account.logOut') }}</button>
    </div>
  </dialog>
</template>
