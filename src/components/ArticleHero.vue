<script setup>
import heroImg from "../assets/hero-worldcup.jpg";

defineProps({
  caption: { type: String, required: true },
});
</script>

<template>
  <figure class="hero">
    <img class="hero__img" :src="heroImg" alt="" />
    <figcaption class="hero__caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.hero {
  margin: 0 0 24px;
}
.hero__img {
  display: block;
  width: 700px;
  max-width: 100%;
  height: auto;
  border-radius: var(--radius);
}
.hero__caption {
  margin-top: 8px;
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.4;
}
</style>
