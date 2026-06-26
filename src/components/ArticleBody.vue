<script setup>
import videoImg from "../assets/embedded-video.png";

defineProps({
  paragraphs: { type: Array, required: true },
  embeddedVideo: { type: Object, required: true },
});
</script>

<template>
  <div class="body">
    <p v-for="(p, i) in paragraphs.slice(0, 5)" :key="`a${i}`" class="body__p">
      {{ p }}
    </p>

    <figure class="embed">
      <button class="embed__media" type="button" :aria-label="`Play video: ${embeddedVideo.title}`">
        <img class="embed__img" :src="videoImg" alt="" />
        <span class="embed__play" aria-hidden="true"><span class="mi">play_arrow</span></span>
      </button>
      <figcaption class="embed__cap">
        <span class="embed__title">{{ embeddedVideo.title }}</span>
        <span class="embed__meta">{{ embeddedVideo.meta }}</span>
      </figcaption>
    </figure>

    <p v-for="(p, i) in paragraphs.slice(5)" :key="`b${i}`" class="body__p">
      {{ p }}
    </p>
  </div>
</template>

<style scoped>
.body {
  font-family: var(--font-serif);
}
.body__p {
  font-size: 18px;
  line-height: 32px;
  color: var(--color-text);
  margin: 0 0 24px;
}

.embed {
  margin: 8px 0 28px;
}
.embed__media {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: var(--radius);
  overflow: hidden;
}
.embed__img {
  display: block;
  width: 100%;
  height: auto;
}
.embed__play {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(204, 0, 0, 0.92);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease;
}
.embed__play .mi {
  font-size: 40px;
}
.embed__media:hover .embed__play {
  transform: scale(1.08);
}
.embed__cap {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  font-family: var(--font-sans);
}
.embed__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}
.embed__meta {
  font-size: 12px;
  color: var(--color-text-tertiary);
  white-space: nowrap;
}
</style>
