<script setup>
import { ref } from "vue";

defineProps({
  nav: { type: Array, required: true },
});

const emit = defineEmits(["search"]);
const query = ref("");

function onSubmit() {
  emit("search", query.value);
}
</script>

<template>
  <footer id="site-nav-footer" class="footer" role="contentinfo">
    <div class="footer__inner">
      <form class="footer__search" role="search" @submit.prevent="onSubmit">
        <label for="footer-search" class="sr-only">Search CNN</label>
        <input
          id="footer-search"
          v-model="query"
          class="footer__input"
          type="search"
          placeholder="Search CNN..."
          autocomplete="off"
        />
        <button class="footer__search-btn" type="submit" aria-label="Search">
          <span class="mi" aria-hidden="true">search</span>
        </button>
      </form>

      <nav class="footer__nav" aria-label="Site navigation">
        <div v-for="col in nav" :key="col.title" class="footer__col">
          <h3 class="footer__title">
            <a href="#">{{ col.title }}</a>
          </h3>
          <ul v-if="col.items.length" class="footer__list">
            <li v-for="item in col.items" :key="item">
              <a class="footer__link" href="#">{{ item }}</a>
            </li>
          </ul>
        </div>
      </nav>

      <div class="footer__legal">
        <span class="footer__logo">CNN</span>
        <p class="footer__copy">
          &copy; 2026 Cable News Network. A Warner Bros. Discovery Company. All
          Rights Reserved. — Demo implementation of a Figma frame.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-footer);
  color: #cfcfcf;
}
.footer__inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 40px 48px 56px;
}

.footer__search {
  display: flex;
  margin-bottom: 36px;
  max-width: 100%;
}
.footer__input {
  flex: 1;
  height: 48px;
  border: 1px solid #3a3a3a;
  border-right: none;
  border-radius: 4px 0 0 4px;
  background: #161616;
  color: #fff;
  padding: 0 14px;
  font-size: 16px;
}
.footer__input::placeholder {
  color: #888;
}
.footer__search-btn {
  width: 56px;
  border: 1px solid #3a3a3a;
  border-radius: 0 4px 4px 0;
  background: #222;
  color: #fff;
  cursor: pointer;
}
.footer__search-btn:hover {
  background: #2c2c2c;
}

.footer__nav {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 28px 20px;
}
.footer__col {
  min-width: 0;
}
.footer__title {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 700;
}
.footer__title a {
  color: #fff;
  text-decoration: none;
}
.footer__title a:hover {
  color: var(--cnn-red);
}
.footer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.footer__link {
  color: #b4b4b4;
  text-decoration: none;
  font-size: 13px;
}
.footer__link:hover {
  color: #fff;
  text-decoration: underline;
}

.footer__legal {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid #2a2a2a;
  display: flex;
  align-items: center;
  gap: 16px;
}
.footer__logo {
  font-weight: 800;
  font-size: 28px;
  color: var(--cnn-red);
  letter-spacing: -1px;
}
.footer__copy {
  margin: 0;
  font-size: 12px;
  color: #8a8a8a;
  line-height: 1.5;
}

@media (max-width: 1100px) {
  .footer__nav {
    grid-template-columns: repeat(4, 1fr);
  }
}
@media (max-width: 760px) {
  .footer__inner {
    padding: 32px 20px 40px;
  }
  .footer__nav {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
