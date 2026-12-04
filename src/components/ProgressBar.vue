<script setup>
/**
 * Progress bar; progress — on the way to a "not less than" target, see targetProgress. part — the share of the value
 * shown at the end of the filled part in a lighter shade of the same color (the fiber of the carbs)
 */
import { computed } from 'vue';
import { progressClass, progressStyle } from '../js/ui.js';

const props = defineProps({
  value: { type: Number, required: true },
  target: { type: Number, default: null },
  status: { type: String, default: null },
  progress: { type: Number, default: null },
  part: { type: Number, default: 0 },
});
const pct = computed(() => (props.target > 0 ? Math.min(100, (props.value / props.target) * 100) : 0));
// Share of the filled part, not of the whole bar
const partPct = computed(() => (props.value > 0 ? Math.min(100, (props.part / props.value) * 100) : 0));
</script>

<template>
  <div :class="['bar', progressClass(status, progress)]" :style="progressStyle(progress)"><i :style="`width:${pct}%`"><b v-if="partPct" :style="`width:${partPct}%`" /></i></div>
</template>
