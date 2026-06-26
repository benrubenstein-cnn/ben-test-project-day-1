<script setup>
import { ref, computed } from "vue";
import EditorToolbar from "./components/EditorToolbar.vue";
import ArticleHeader from "./components/ArticleHeader.vue";
import ArticleHero from "./components/ArticleHero.vue";
import VideoPlaylist from "./components/VideoPlaylist.vue";
import AiSummary from "./components/AiSummary.vue";
import ArticleBody from "./components/ArticleBody.vue";
import AdSlot from "./components/AdSlot.vue";
import ContentRecs from "./components/ContentRecs.vue";
import SiteFooter from "./components/SiteFooter.vue";
import {
  article,
  tabs,
  statusOptions,
  summary,
  heroCaption,
  videoPlaylist,
  body,
  embeddedVideo,
  footerNav,
} from "./data/article.js";

const activeTab = ref("content");
const status = ref(article.status);

// Simple undo/redo demo stack around the status field.
const history = ref([article.status]);
const pointer = ref(0);
const canUndo = computed(() => pointer.value > 0);
const canRedo = computed(() => pointer.value < history.value.length - 1);

function setStatus(next) {
  if (next === status.value) return;
  status.value = next;
  history.value = history.value.slice(0, pointer.value + 1);
  history.value.push(next);
  pointer.value = history.value.length - 1;
  toast(`Status set to "${next}"`);
}
function undo() {
  if (!canUndo.value) return;
  pointer.value -= 1;
  status.value = history.value[pointer.value];
  toast("Undo");
}
function redo() {
  if (!canRedo.value) return;
  pointer.value += 1;
  status.value = history.value[pointer.value];
  toast("Redo");
}

// Toast notifications (polite live region).
const toastMsg = ref("");
let toastTimer = null;
function toast(msg) {
  toastMsg.value = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastMsg.value = ""), 2600);
}

async function copyTitle() {
  try {
    await navigator.clipboard.writeText(article.headline);
    toast("Article title copied");
  } catch {
    toast("Couldn\u2019t copy \u2014 clipboard unavailable");
  }
}

const tabBlurb = {
  distribution: "Manage where and when this story is published across platforms, newsletters, and social channels.",
  settings: "Configure metadata, URL slug, canonical settings, and access permissions for this article.",
  planning: "Track editorial assignments, deadlines, and the production status for this story.",
  notes: "Internal notes and editor comments visible only to the newsroom team.",
};
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>

  <EditorToolbar
    :environment="article.environment"
    :page="article.page"
    :title="article.headline"
    :can-undo="canUndo"
    :can-redo="canRedo"
    @undo="undo"
    @redo="redo"
    @copy-title="copyTitle"
    @publish="toast('Publish flow opened')"
    @preview="toast('Opening preview\u2026')"
  />

  <ArticleHeader
    :article="article"
    :tabs="tabs"
    :active-tab="activeTab"
    @update:active-tab="activeTab = $event"
  />

  <main id="main-content" class="page">
    <!-- Content tab -->
    <div
      v-show="activeTab === 'content'"
      id="panel-content"
      role="tabpanel"
      aria-labelledby="tab-content"
      tabindex="0"
      class="layout"
    >
      <div class="layout__main">
        <ArticleHero :caption="heroCaption" />
        <VideoPlaylist :playlist="videoPlaylist" @play="(v) => toast(`Playing: ${v.title}`)" />
        <AiSummary
          :summary="summary"
          :status="status"
          :status-options="statusOptions"
          @update:status="setStatus"
          @toast="toast"
        />
        <ArticleBody :paragraphs="body" :embedded-video="embeddedVideo" />
      </div>

      <div class="layout__rail">
        <AdSlot label="ad_right_atf_01" :height="356" />
        <AdSlot label="ad_right_btf_01" :height="600" />
      </div>
    </div>

    <!-- Other tabs -->
    <div
      v-for="t in tabs.filter((x) => x.id !== 'content')"
      :key="t.id"
      v-show="activeTab === t.id"
      :id="`panel-${t.id}`"
      role="tabpanel"
      :aria-labelledby="`tab-${t.id}`"
      tabindex="0"
      class="placeholder-panel"
    >
      <h2 class="placeholder-panel__title">{{ t.label }}</h2>
      <p class="placeholder-panel__text">{{ tabBlurb[t.id] }}</p>
    </div>

    <div class="billboard">
      <AdSlot label="ad_multi_atf_01 (billboard)" :height="90" />
    </div>
  </main>

  <ContentRecs />
  <SiteFooter :nav="footerNav" @search="(q) => toast(q ? `Searching: ${q}` : 'Enter a search term')" />

  <div class="toast-region" aria-live="polite" role="status">
    <transition name="toast">
      <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
    </transition>
  </div>
</template>

<style scoped>
.page {
  background: var(--color-bg);
}
.layout {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 32px 48px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 318px;
  gap: 48px;
  align-items: start;
}
.layout__main {
  max-width: var(--article-col);
  width: 100%;
  justify-self: center;
  grid-column: 1;
}
.layout__rail {
  position: sticky;
  top: calc(var(--toolbar-h) + 16px);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.placeholder-panel {
  max-width: 820px;
  margin: 0 auto;
  padding: 64px 48px;
  text-align: center;
}
.placeholder-panel__title {
  font-family: var(--font-serif);
  font-size: 28px;
  margin: 0 0 12px;
}
.placeholder-panel__text {
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.6;
  margin: 0;
}

.billboard {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 8px 48px 40px;
}

.toast-region {
  position: fixed;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  z-index: 300;
  pointer-events: none;
}
.toast {
  background: #0c0c0c;
  color: #fff;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: var(--shadow-pop);
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 1000px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .layout__rail {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
  }
  .layout__rail > * {
    flex: 1 1 280px;
  }
}
@media (max-width: 760px) {
  .layout,
  .billboard {
    padding-left: 20px;
    padding-right: 20px;
  }
}
</style>
