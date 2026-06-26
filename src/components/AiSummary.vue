<script setup>
import { ref, onBeforeUnmount } from "vue";

const props = defineProps({
  summary: { type: Object, required: true },
  status: { type: String, required: true },
  statusOptions: { type: Array, required: true },
});

const emit = defineEmits(["update:status", "toast"]);

const expanded = ref(true);
const menuOpen = ref(false);
const menuBtn = ref(null);

function toggleExpanded() {
  expanded.value = !expanded.value;
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  if (menuOpen.value) {
    document.addEventListener("click", onDocClick, true);
    document.addEventListener("keydown", onMenuKey);
  } else {
    closeMenu();
  }
}
function closeMenu() {
  menuOpen.value = false;
  document.removeEventListener("click", onDocClick, true);
  document.removeEventListener("keydown", onMenuKey);
}
function onDocClick(e) {
  if (!e.target.closest(".status")) closeMenu();
}
function onMenuKey(e) {
  if (e.key === "Escape") {
    closeMenu();
    menuBtn.value?.focus();
  }
}
function pick(option) {
  emit("update:status", option);
  closeMenu();
  menuBtn.value?.focus();
}

async function copySummary() {
  const text = props.summary.bullets.map((b) => `\u2022 ${b}`).join("\n");
  try {
    await navigator.clipboard.writeText(text);
    emit("toast", "Summary copied to clipboard");
  } catch {
    emit("toast", "Couldn\u2019t copy \u2014 clipboard unavailable");
  }
}

onBeforeUnmount(closeMenu);
</script>

<template>
  <section class="summary" aria-labelledby="summary-heading">
    <div class="summary__card">
      <div class="summary__bar">
        <p class="summary__generated">{{ summary.generated }}</p>

        <div class="summary__actions">
          <button
            class="summary__copy"
            type="button"
            aria-label="Copy summary to clipboard"
            @click="copySummary"
          >
            <span class="mi" aria-hidden="true">content_copy</span>
          </button>

          <div class="status">
            <button
              ref="menuBtn"
              class="status__pill"
              type="button"
              :aria-expanded="menuOpen"
              aria-haspopup="listbox"
              aria-label="Change summary status"
              @click="toggleMenu"
            >
              <span class="status__label">{{ status }}</span>
              <span class="mi status__caret" aria-hidden="true">arrow_drop_down</span>
            </button>
            <ul v-if="menuOpen" class="status__menu" role="listbox" aria-label="Status">
              <li
                v-for="opt in statusOptions"
                :key="opt"
                class="status__option"
                :class="{ 'status__option--active': opt === status }"
                role="option"
                :aria-selected="opt === status"
                tabindex="0"
                @click="pick(opt)"
                @keydown.enter.prevent="pick(opt)"
                @keydown.space.prevent="pick(opt)"
              >
                {{ opt }}
              </li>
            </ul>
          </div>

          <button class="summary__publish" type="button" disabled>Publish</button>
        </div>
      </div>

      <h2 id="summary-heading" class="summary__title-row">
        <button
          class="summary__toggle"
          type="button"
          :aria-expanded="expanded"
          aria-controls="summary-body"
          @click="toggleExpanded"
        >
          <span class="summary__sparkle" aria-hidden="true">
            <span class="mi">auto_awesome</span>
          </span>
          <span class="summary__title">Summary</span>
          <span class="mi summary__chevron" aria-hidden="true">
            {{ expanded ? "expand_less" : "expand_more" }}
          </span>
        </button>
      </h2>

      <div v-show="expanded" id="summary-body" class="summary__body">
        <ul class="summary__list">
          <li v-for="(b, i) in summary.bullets" :key="i" class="summary__item">
            {{ b }}
          </li>
        </ul>
        <p class="summary__note">{{ summary.reviewedNote }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary {
  padding-bottom: 24px;
}
.summary__card {
  background: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.summary__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--color-bg-muted);
  padding: 12px;
  min-height: 60px;
}
.summary__generated {
  margin: 0;
  flex: 1;
  font-size: 12px;
  color: var(--color-text-tertiary);
  font-weight: 500;
}
.summary__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.summary__copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  color: rgba(0, 0, 0, 0.54);
  transition: background 0.15s ease;
}
.summary__copy:hover {
  background: rgba(0, 0, 0, 0.06);
}

.status {
  position: relative;
}
.status__pill {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 4px 0 12px;
  border: none;
  border-radius: 16px;
  background: var(--cnn-magenta);
  color: #fff;
  cursor: pointer;
}
.status__label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.28px;
  text-transform: capitalize;
}
.status__caret {
  font-size: 24px;
}
.status__menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  margin: 0;
  padding: 6px;
  list-style: none;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: var(--shadow-pop);
  min-width: 150px;
  z-index: 20;
}
.status__option {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
  text-transform: capitalize;
  cursor: pointer;
}
.status__option:hover {
  background: #f3f3f3;
}
.status__option--active {
  color: var(--cnn-magenta);
  font-weight: 700;
}

.summary__publish {
  height: 36px;
  min-width: 80px;
  padding: 0 16px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--color-publish);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  opacity: 0.5;
  cursor: not-allowed;
}

.summary__title-row {
  margin: 0;
}
.summary__toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background: transparent;
  border: none;
  padding: 16px;
  cursor: pointer;
  text-align: left;
}
.summary__sparkle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(135deg, #bc0d80, #7b2ff7);
  color: #fff;
}
.summary__sparkle .mi {
  font-size: 18px;
}
.summary__title {
  flex: 1;
  font-family: Arial, sans-serif;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--color-text);
}
.summary__chevron {
  color: var(--color-text-secondary);
}

.summary__body {
  padding: 0 16px 16px;
}
.summary__list {
  margin: 0;
  padding-left: 24px;
}
.summary__item {
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 32px;
  color: var(--color-text);
  margin-bottom: 4px;
}
.summary__note {
  margin: 12px 0 0;
  padding-left: 24px;
  font-family: var(--font-serif);
  font-size: 16px;
  line-height: 28px;
  color: var(--color-text-secondary);
}
</style>
