<template>
  <div class="content-flow subpage-mode">
    <section style="transform: rotate(-1deg)">
      <LineNumbers :count="posts.length * 6 + 4" />
      <h2 class="heading">Blog</h2>

      <div v-if="posts.length" class="blog-list">
        <article v-for="post in posts" :key="post.id" class="blog-card">
          <img
            v-if="post.image"
            :src="post.image"
            :alt="post.title"
            class="blog-img"
            loading="lazy"
          />
          <div class="blog-body">
            <span class="blog-meta">{{ post.date }} · {{ post.category }}</span>
            <h3>{{ post.title }}</h3>
            <p>{{ post.excerpt }}</p>
            <div class="blog-tags">
              <span v-for="tag in post.tags" :key="tag" class="blog-tag">{{
                tag
              }}</span>
            </div>
          </div>
        </article>
      </div>
      <p v-else>New posts coming soon...</p>
    </section>
  </div>
</template>

<script setup>
import LineNumbers from "../components/LineNumbers.vue";
import { blogData } from "../data/blog.js";

const posts = [...blogData].sort((a, b) => (a.date < b.date ? 1 : -1));
</script>

<style scoped>
.blog-list {
  display: grid;
  gap: 2.5rem;
  margin-top: 2rem;
}
.blog-card {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(136, 160, 112, 0.2);
  padding: 1.5rem;
}
.blog-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.blog-meta {
  font-family: var(--font-code);
  color: var(--main-color);
  font-size: 1.2rem;
}
.blog-body h3 {
  font-size: 2.2rem;
  margin: 0.5rem 0 1rem;
}
.blog-body p {
  font-size: 1.5rem;
  line-height: 1.6;
}
.blog-tags {
  display: flex;
  gap: 0.8rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}
.blog-tag {
  font-family: var(--font-code);
  font-size: 1.1rem;
  border: 1px solid var(--main-color);
  color: var(--main-color);
  padding: 2px 10px;
}
@media (max-width: 700px) {
  .blog-card {
    grid-template-columns: 1fr;
  }
}
</style>
