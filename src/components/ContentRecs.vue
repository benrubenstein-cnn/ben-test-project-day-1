<script setup>
const groups = [
  { id: "upnext", title: "Up next", kind: "Content Rec" },
  { id: "popular", title: "Most popular", kind: "Content Rec" },
  { id: "upnext2", title: "Up next", kind: "Content Rec" },
  { id: "popular2", title: "Most popular", kind: "Content Rec" },
];
</script>

<template>
  <section class="recs" aria-labelledby="recs-heading">
    <h2 id="recs-heading" class="recs__heading">Dynamic Content Wrapper</h2>
    <div class="recs__grid">
      <a v-for="g in groups" :key="g.id" class="rec" href="#">
        <span class="rec__title">{{ g.title }}</span>
        <span class="rec__kind">{{ g.kind }}</span>
        <span class="mi rec__arrow" aria-hidden="true">arrow_forward</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.recs {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 32px 48px;
}
.recs__heading {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--color-text-tertiary);
  margin: 0 0 16px;
}
.recs__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
}
.rec {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: #fff;
  text-decoration: none;
  color: var(--color-text);
  transition: box-shadow 0.15s ease, transform 0.15s ease;
}
.rec:hover {
  box-shadow: var(--shadow-card);
  transform: translateY(-1px);
}
.rec__title {
  font-weight: 700;
  font-size: 14px;
}
.rec__kind {
  flex: 1;
  font-size: 13px;
  color: var(--color-text-secondary);
}
.rec__arrow {
  font-size: 18px;
  color: var(--cnn-red);
}

@media (max-width: 760px) {
  .recs {
    padding: 24px 20px;
  }
}
</style>
