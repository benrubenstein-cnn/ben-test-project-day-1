<script setup>
import { ref } from "vue";

const props = defineProps({
  playlist: { type: Object, required: true },
});

const emit = defineEmits(["play"]);

const track = ref(null);
const nowPlaying = ref(props.playlist.items[0]?.id ?? null);

function scrollBy(dir) {
  track.value?.scrollBy({ left: dir * 320, behavior: "smooth" });
}
function play(item) {
  nowPlaying.value = item.id;
  emit("play", item);
}
</script>

<template>
  <section class="playlist" aria-labelledby="playlist-heading">
    <div class="playlist__head">
      <h2 id="playlist-heading" class="playlist__title">{{ playlist.title }}</h2>
      <div class="playlist__nav">
        <button class="playlist__arrow" type="button" aria-label="Scroll playlist left" @click="scrollBy(-1)">
          <span class="mi" aria-hidden="true">chevron_left</span>
        </button>
        <button class="playlist__arrow" type="button" aria-label="Scroll playlist right" @click="scrollBy(1)">
          <span class="mi" aria-hidden="true">chevron_right</span>
        </button>
      </div>
    </div>

    <ul ref="track" class="playlist__track" tabindex="0" aria-label="Video playlist items">
      <li v-for="item in playlist.items" :key="item.id" class="playlist__cell">
        <button
          class="vcard"
          :class="{ 'vcard--active': item.id === nowPlaying }"
          type="button"
          :aria-pressed="item.id === nowPlaying"
          :aria-label="`Play: ${item.title}, ${item.duration}`"
          @click="play(item)"
        >
          <span class="vcard__thumb" aria-hidden="true">
            <span class="mi vcard__play">play_arrow</span>
            <span class="vcard__dur">{{ item.duration }}</span>
          </span>
          <span class="vcard__title">{{ item.title }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.playlist {
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: #fff;
  padding: 12px 0 16px;
  margin-bottom: 24px;
}
.playlist__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 16px 12px;
}
.playlist__title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}
.playlist__nav {
  display: flex;
  gap: 6px;
}
.playlist__arrow {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: #fff;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text);
}
.playlist__arrow:hover {
  background: #f3f3f3;
}

.playlist__track {
  list-style: none;
  margin: 0;
  padding: 0 16px;
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.playlist__cell {
  scroll-snap-align: start;
  flex: 0 0 auto;
}

.vcard {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 279px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  text-align: left;
}
.vcard:hover {
  background: #f6f6f6;
}
.vcard--active {
  border-color: var(--cnn-red);
  background: #fff5f5;
}
.vcard__thumb {
  position: relative;
  flex: 0 0 auto;
  width: 101px;
  height: 62px;
  border-radius: 4px;
  background: linear-gradient(135deg, #2b2b2b, #555);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.vcard__play {
  color: #fff;
  font-size: 30px;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6));
}
.vcard__dur {
  position: absolute;
  right: 4px;
  bottom: 4px;
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  padding: 1px 4px;
  border-radius: 2px;
}
.vcard__title {
  font-size: 13px;
  line-height: 1.35;
  color: var(--color-text);
  font-weight: 600;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
