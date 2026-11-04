<script setup lang="ts">
const colorMode = useColorMode()
console.log(colorMode.preference)
</script>
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
<style>
/* Design manual v1.2: IBM Plex Mono for all text; Orbitron lives only in the logo SVGs */
@font-face {
  font-family: "IBM Plex Mono";
  src: url("/fonts/IBMPlexMono-Regular.ttf") format("truetype");
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Mono";
  src: url("/fonts/IBMPlexMono-SemiBold.ttf") format("truetype");
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "IBM Plex Mono";
  src: url("/fonts/IBMPlexMono-Bold.ttf") format("truetype");
  font-weight: 700;
  font-display: swap;
}

body {
  background-color: #fff;
  color: #0F2A3D;
}

.dark-mode body {
  background-color: #0B1620;
  color: #E6F1F3;
}

.sepia-mode body {
  background-color: #f1e7d0;
  color: #433422;
}
</style>
