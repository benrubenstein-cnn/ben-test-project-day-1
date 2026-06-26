<script setup>
import { ref } from "vue";

const props = defineProps({
  environment: { type: String, required: true },
  page: { type: String, required: true },
  title: { type: String, required: true },
  canUndo: { type: Boolean, default: false },
  canRedo: { type: Boolean, default: false },
});

const emit = defineEmits([
  "toggle-menu",
  "undo",
  "redo",
  "copy-title",
  "publish",
  "preview",
]);

const menuOpen = ref(false);
function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  emit("toggle-menu", menuOpen.value);
}

const actions = [
  { key: "notifications", icon: "mark_chat_read", label: "View internal notifications" },
  { key: "contributors", icon: "people", label: "Contributors" },
  { key: "find", icon: "find_in_page", label: "Find on page" },
];
</script>

<template>
  <header class="toolbar" role="banner">
    <div class="toolbar__inner">
      <div class="toolbar__left">
        <button
          class="icon-btn"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="site-nav-footer"
          aria-label="Toggle navigation menu"
          @click="toggleMenu"
        >
          <span class="mi" aria-hidden="true">menu</span>
        </button>

        <span class="env-badge">{{ environment }}</span>

        <button class="page-status" type="button">
          <span class="mi page-status__edit" aria-hidden="true">mode_edit</span>
          <span class="page-status__label">Page:</span>
          <span class="page-status__pill">{{ page }}</span>
          <span class="mi page-status__caret" aria-hidden="true">expand_more</span>
        </button>

        <p class="toolbar__title" :title="title">{{ title }}</p>
      </div>

      <div class="toolbar__right">
        <span class="avatar" aria-hidden="true">CU</span>

        <button
          class="icon-btn"
          type="button"
          aria-label="Copy article text to clipboard"
          @click="emit('copy-title')"
        >
          <span class="mi" aria-hidden="true">content_copy</span>
        </button>

        <button
          class="icon-btn"
          type="button"
          aria-label="Undo"
          :disabled="!canUndo"
          @click="emit('undo')"
        >
          <span class="mi" aria-hidden="true">undo</span>
        </button>

        <button
          class="icon-btn"
          type="button"
          aria-label="Redo"
          :disabled="!canRedo"
          @click="emit('redo')"
        >
          <span class="mi" aria-hidden="true">redo</span>
        </button>

        <button
          v-for="a in actions"
          :key="a.key"
          class="icon-btn toolbar__hide-sm"
          type="button"
          :aria-label="a.label"
        >
          <span class="mi" aria-hidden="true">{{ a.icon }}</span>
        </button>

        <button
          class="icon-btn"
          type="button"
          aria-label="Preview in new tab"
          @click="emit('preview')"
        >
          <span class="mi" aria-hidden="true">open_in_new</span>
        </button>

        <button class="publish-btn" type="button" @click="emit('publish')">
          Publish
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.toolbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-toolbar);
  color: var(--color-text-inverse);
  box-shadow: var(--shadow-toolbar);
}
.toolbar__inner {
  height: var(--toolbar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 12px;
}
.toolbar__left,
.toolbar__right {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.toolbar__right {
  gap: 2px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.15s ease;
}
.icon-btn:hover {
  background: rgba(255, 255, 255, 0.12);
}
.icon-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.env-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 3px;
  background: rgba(204, 0, 0, 0.18);
  color: #ff8a8a;
  white-space: nowrap;
  margin: 0 4px;
}

.page-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: inherit;
  border-radius: 4px;
  padding: 5px 8px;
  cursor: pointer;
  white-space: nowrap;
}
.page-status:hover {
  background: rgba(255, 255, 255, 0.08);
}
.page-status__edit {
  font-size: 18px;
}
.page-status__label {
  font-size: 14px;
  opacity: 0.85;
}
.page-status__pill {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.14);
}
.page-status__caret {
  font-size: 18px;
  opacity: 0.7;
}

.toolbar__title {
  margin: 0 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #3a3a3a;
  font-size: 12px;
  font-weight: 700;
  margin: 0 6px;
  flex: 0 0 auto;
}

.publish-btn {
  margin-left: 8px;
  background: var(--cnn-red);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.2px;
  cursor: pointer;
  flex: 0 0 auto;
  transition: filter 0.15s ease;
}
.publish-btn:hover {
  filter: brightness(1.1);
}

@media (max-width: 900px) {
  .toolbar__title,
  .page-status__label,
  .toolbar__hide-sm {
    display: none;
  }
}
</style>
