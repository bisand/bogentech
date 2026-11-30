<script setup lang="ts">
const { en } = useLang();
useHead(() => ({ htmlAttrs: { lang: en.value ? "en" : "nb" } }));
</script>

<template>
  <Backdrop />
  <LandingNavbar></LandingNavbar>
  <slot></slot>
  <LandingFooter></LandingFooter>
</template>
