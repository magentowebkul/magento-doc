<script setup>
import { computed, ref } from "vue";

const duration = ref(60);
const eligible = computed(() => 10 * 60 + 30 + duration.value);
const refresh = computed(() => Math.ceil(eligible.value / 60) * 60);

function time(minutes) {
  const hour = Math.floor(minutes / 60) % 24;
  const suffix = minutes >= 1440 ? " the next day" : "";
  return (hour % 12 || 12) + ":" + String(minutes % 60).padStart(2, "0")
    + (hour < 12 ? " AM" : " PM") + suffix;
}
</script>

<template>
  <div class="cart-timer">
    <label>Example inactivity period
      <select v-model="duration">
        <option :value="15">15 minutes</option>
        <option :value="30">30 minutes</option>
        <option :value="60">1 hour</option>
        <option :value="120">2 hours</option>
        <option :value="1440">1 day</option>
      </select>
    </label>
    <ol aria-live="polite" aria-atomic="true">
      <li>Last cart update<strong>10:30 AM</strong></li>
      <li>Cart qualifies<strong>{{ time(eligible) }}</strong></li>
      <li>First eligible sync<strong>{{ time(refresh) }}</strong></li>
    </ol>
    <small>This example does not change your Magento settings.</small>
  </div>
</template>

<style scoped>
.cart-timer { padding: 1rem; border: 1px solid var(--vp-c-border); border-radius: .6rem; }
label { display: flex; gap: .6rem; flex-wrap: wrap; align-items: center; font-weight: 600; }
select { font: inherit; color: inherit; background: var(--vp-c-bg); padding: .35rem; border: 1px solid currentColor; border-radius: .3rem; }
ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 1rem; padding: 0; list-style: none; }
li { border-left: .2rem solid var(--vp-c-accent); padding-left: .65rem; }
strong { display: block; }
</style>
