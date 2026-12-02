<script setup>
/**
 * Header of the tab screens: the logo, the account button and "+".
 * addLabel — accessible name of "+"; addDisabled — "+" is shown but can't be pressed (adding is turned off
 * for now); showAdd — false hides "+" (e.g. a friend's days). Emits add.
 */
import { t } from '../js/i18n.js';
import { syncState } from '../js/account.js';
import { incoming } from '../js/friends.js';
import { openAccount } from '../js/sheets.js';
import AppIcon from './AppIcon.vue';

defineProps({
  addLabel: { type: String, required: true },
  addDisabled: { type: Boolean, default: false },
  showAdd: { type: Boolean, default: true },
});
defineEmits(['add']);
</script>

<template>
  <header class="navbar">
    <div class="brand">
      <img class="brand__logo" src="icons/logo.svg" alt="" width="30" height="30">
      <span class="brand__name">{{ t('app.name') }}</span>
    </div>
    <span class="navbar__actions">
      <!-- The dot: changes not saved to the server yet, or a friend request -->
      <button
        type="button"
        :class="['nav-icon', 'account-btn', { 'has-pending': syncState.pending > 0 || incoming.length > 0 }]"
        :aria-label="t('account.title')"
        @click="openAccount"
      >
        <AppIcon name="account" :size="24" />
      </button>
      <button v-if="showAdd" type="button" class="nav-icon nav-add" :aria-label="addLabel" :disabled="addDisabled" @click="$emit('add')">
        <AppIcon name="plus" :size="24" />
      </button>
    </span>
  </header>
</template>
