<script setup>
import { ref } from "vue";

const props = defineProps({
  article: { type: Object, required: true },
  tabs: { type: Array, required: true },
  activeTab: { type: String, required: true },
});

const emit = defineEmits(["update:activeTab"]);

const tabRefs = ref([]);

function selectTab(id) {
  emit("update:activeTab", id);
}

function onKeydown(e, index) {
  const last = props.tabs.length - 1;
  let next = null;
  if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
  else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = last;
  if (next === null) return;
  e.preventDefault();
  const id = props.tabs[next].id;
  selectTab(id);
  tabRefs.value[next]?.focus();
}
</script>

<template>
  <div class="article-head">
    <div class="article-head__inner">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button class="breadcrumb__add icon-pill" type="button" aria-label="Add to breadcrumb">
          <span class="mi" aria-hidden="true">add</span>
        </button>
        <a class="breadcrumb__link" href="#">{{ article.kicker }}</a>
        <span class="breadcrumb__sep" aria-hidden="true">&middot;</span>
        <span class="breadcrumb__meta">{{ article.readTime }}</span>
      </nav>

      <h1 class="headline">{{ article.headline }}</h1>

      <div class="byline">
        <span class="byline__by">By</span>
        <template v-for="(a, i) in article.authors" :key="a.name">
          <span class="byline__author">
            <span class="byline__avatar" aria-hidden="true">{{ a.initials }}</span>
            <a class="byline__name" href="#">{{ a.name }}</a>
          </span><span v-if="i < article.authors.length - 1" class="byline__comma">,&nbsp;</span>
        </template>
        <span class="byline__time">{{ article.timestamp }}</span>
      </div>
    </div>

    <div class="tabs-wrap">
      <div class="tabs" role="tablist" aria-label="Article editing sections">
        <button
          v-for="(t, i) in tabs"
          :key="t.id"
          :ref="(el) => (tabRefs[i] = el)"
          class="tab"
          :class="{ 'tab--active': t.id === activeTab }"
          role="tab"
          type="button"
          :id="`tab-${t.id}`"
          :aria-selected="t.id === activeTab"
          :aria-controls="`panel-${t.id}`"
          :tabindex="t.id === activeTab ? 0 : -1"
          @click="selectTab(t.id)"
          @keydown="onKeydown($event, i)"
        >
          {{ t.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.article-head {
  background: var(--color-bg);
}
.article-head__inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 28px 48px 8px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}
.icon-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--color-border-strong);
  background: #fff;
  cursor: pointer;
  color: var(--color-text-secondary);
}
.icon-pill .mi {
  font-size: 18px;
}
.breadcrumb__link {
  color: var(--cnn-red);
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
}
.breadcrumb__link:hover {
  text-decoration: underline;
}
.breadcrumb__sep {
  color: var(--color-text-tertiary);
}
.breadcrumb__meta {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.headline {
  font-family: var(--font-serif);
  font-weight: 600;
  font-size: 40px;
  line-height: 1.16;
  letter-spacing: -0.01em;
  margin: 0 0 22px;
  color: var(--color-text);
  position: relative;
  padding-left: 18px;
}
.headline::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 5px;
  background: var(--cnn-red);
  border-radius: 2px;
}

.byline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  color: var(--color-text-secondary);
  padding-bottom: 18px;
}
.byline__by {
  margin-right: 2px;
}
.byline__author {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.byline__avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #d9d9d9;
  color: #555;
  font-size: 10px;
  font-weight: 700;
}
.byline__name {
  color: var(--cnn-red);
  font-weight: 600;
  text-decoration: none;
}
.byline__name:hover {
  text-decoration: underline;
}
.byline__comma {
  color: var(--color-text-secondary);
}
.byline__time {
  margin-left: 12px;
  color: var(--color-text-tertiary);
  font-size: 14px;
}

.tabs-wrap {
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg);
}
.tabs {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  gap: 4px;
}
.tab {
  appearance: none;
  background: transparent;
  border: none;
  padding: 22px 18px 18px;
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text-secondary);
  cursor: pointer;
  position: relative;
  white-space: nowrap;
}
.tab:hover {
  color: var(--color-text);
}
.tab--active {
  color: var(--color-text);
}
.tab--active::after {
  content: "";
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: -1px;
  height: 3px;
  background: var(--cnn-red);
  border-radius: 2px 2px 0 0;
}

@media (max-width: 760px) {
  .article-head__inner,
  .tabs {
    padding-left: 20px;
    padding-right: 20px;
  }
  .headline {
    font-size: 28px;
  }
  .tabs {
    overflow-x: auto;
  }
}
</style>
