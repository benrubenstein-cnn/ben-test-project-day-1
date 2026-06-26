<script setup>
defineProps({
  label: { type: String, required: true },
  height: { type: Number, default: 250 },
});
</script>

<template>
  <aside
    class="ad"
    :style="{ minHeight: height + 'px' }"
    role="complementary"
    aria-label="Advertisement"
  >
    <span class="ad__tag">Advertisement</span>
    <span class="ad__label">{{ label }}</span>
  </aside>
</template>

<style scoped>
.ad {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px dashed var(--color-border-strong);
  background: repeating-linear-gradient(
    45deg,
    #fafafa,
    #fafafa 10px,
    #f2f2f2 10px,
    #f2f2f2 20px
  );
  color: var(--color-text-tertiary);
  border-radius: var(--radius);
}
.ad__tag {
  font-size: 10px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.ad__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-secondary);
}
</style>
