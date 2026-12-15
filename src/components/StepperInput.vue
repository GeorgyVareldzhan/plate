<script setup>
/**
 * Quantity stepper "− 150 g +": a number input between minus and plus buttons, with a unit after the number.
 * v-model is the number in the shown unit (grams, pieces, servings); the parent converts and clamps it.
 * The input is not bound to the value: typing "12," must not be rewritten to "12", "1" on the way to "10" must stay.
 * Typed numbers reach the parent after a pause in typing (the totals are not recounted on every key),
 * at once on blur, Enter, a step button or when the stepper goes away.
 * "−" / "+" snap to a multiple of the step (123 → 130 or 120); a button at the min / max is disabled.
 */
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { debounce, num, toInput } from '../js/dom.js';
import { INPUT_DELAY } from '../js/debounced.js';
import { t } from '../js/i18n.js';
import { round } from '../js/items.js';
import AppIcon from './AppIcon.vue';

const props = defineProps({
  modelValue: { type: Number, required: true },
  step: { type: Number, required: true },
  unit: { type: String, required: true },
  label: { type: String, required: true }, // input label for screen readers
  digits: { type: Number, default: 1 }, // decimals shown
  min: { type: Number, default: 0 },
  max: { type: Number, default: Infinity },
  id: { type: String, default: null },
  inputmode: { type: String, default: 'decimal' },
});
const emit = defineEmits(['update:modelValue']);

const input = ref(null);
const show = (value = props.modelValue) => {
  if (input.value) {
    input.value.value = toInput(round(value, props.digits));
  }
};
onMounted(() => show());
// Changed from outside (unit toggle, another device, products of a dish): follow, unless it is being typed in
watch(() => props.modelValue, () => {
  if (document.activeElement !== input.value) {
    show();
  }
});

const typed = debounce((text) => emit('update:modelValue', num(text)), INPUT_DELAY);
onBeforeUnmount(() => typed.flush());

/**
 * The value now: a typed number not yet sent is newer than the prop (the parent takes it on its next render)
 */
function current() {
  const text = input.value?.value;
  return document.activeElement === input.value && Number.isFinite(num(text)) ? num(text) : props.modelValue;
}

async function onBlur() {
  typed.flush();
  // The prop follows the sent number on the parent's next render
  await nextTick();
  show();
}

function step(direction) {
  const base = current();
  typed.cancel();
  const units = base / props.step;
  const next = direction > 0
    ? (Math.floor(units + 1e-9) + 1) * props.step
    : (Math.ceil(units - 1e-9) - 1) * props.step;
  const value = Math.min(props.max, Math.max(props.min, round(next, 2)));
  emit('update:modelValue', value);
  show(value);
}

function onFocus() {
  setTimeout(() => input.value?.select(), 0);
}
</script>

<template>
  <div class="stepper">
    <button type="button" :aria-label="t('item.decrease')" :disabled="modelValue <= min" @click="step(-1)"><AppIcon name="minus" :size="18" /></button>
    <input
      :id="id"
      ref="input"
      type="text"
      :inputmode="inputmode"
      autocomplete="off"
      enterkeyhint="done"
      :aria-label="label"
      @focus="onFocus"
      @input="typed($event.target.value)"
      @blur="onBlur"
      @keydown.enter="$event.target.blur()"
    >
    <span class="stepper__unit">{{ unit }}</span>
    <button type="button" :aria-label="t('item.increase')" :disabled="modelValue >= max" @click="step(1)"><AppIcon name="plus" :size="18" /></button>
  </div>
</template>
