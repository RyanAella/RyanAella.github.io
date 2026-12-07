<template>
  <header class="header">
    <div class="decoration" style="top: 5%; left: 5%; font-size: 3rem">
      010110
    </div>
    <router-link to="/" class="logo">Rebecca <span>Biebl</span></router-link>

    <button
      class="menu-btn"
      :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isMenuOpen"
      @click="isMenuOpen = !isMenuOpen"
    >
      <i class="bx bx-menu" id="menu-icon"></i>
    </button>

    <nav class="navbar" :class="{ active: isMenuOpen }">
      <router-link v-for="item in navItems" :key="item.path" :to="item.path">
        {{ item.name }}
      </router-link>
    </nav>
  </header>
</template>

<script setup>
import { ref } from "vue";

const isMenuOpen = ref(false);
const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Education", path: "/education" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];
</script>
