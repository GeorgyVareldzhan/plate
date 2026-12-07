<script setup>
/**
 * Quantity stepper "− 150 g +": a number input between minus and plus buttons, with a unit after the number.
 * v-model is the number in the shown unit (grams, pieces, servings); the parent converts and clamps it.
 * The input is not bound to the value: typing "12," must not be rewritten to "12", "1" on the way to "10" must stay.
 * "−" / "+" snap to a multiple of the step (123 → 130 or 120); a button at the min / max is disabled.
 */
import { onMounted, ref, watch } from 'vue';
import { num, toInput } from '../js/dom.js';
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

function step(direction) {
  const units = props.modelValue / props.step;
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
      @input="emit('update:modelValue', num($event.target.value))"
      @blur="show()"
      @keydown.enter="$event.target.blur()"
    >
    <span class="stepper__unit">{{ unit }}</span>
    <button type="button" :aria-label="t('item.increase')" :disabled="modelValue >= max" @click="step(1)"><AppIcon name="plus" :size="18" /></button>
  </div>
</template>
