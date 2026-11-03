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
@font-face {
  font-family: "Orbitron";
  src: url("/fonts/Orbitron-VF.ttf") format("truetype");
  font-weight: 400 900;
  font-display: swap;
}

/* Design manual: Orbitron for headings and short labels only */
h1, h2, h3 {
  font-family: "Orbitron", sans-serif;
  letter-spacing: 0.02em;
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
