<script setup>
const { t } = useLang();
</script>

<template>
  <footer class="my-20">
    <p class="text-center text-sm text-brand-muted">
      Copyright © {{ new Date().getFullYear() }} BogenTech. {{ t("Alle rettigheter forbeholdt.", "All rights reserved.") }}
    </p>
    <!--
      Can we ask you a favor 🙏
      Please keep this backlink on your website if possible.
    -->
    <p class="text-center text-xs text-brand-muted mt-1">
      Made by
      <a
        href="https://github.com/bisand"
        target="_blank"
        rel="noopener"
        class="hover:underline"
      >
        bisand
      </a>
      with attribution to
      <a
        href="https://web3templates.com"
        target="_blank"
        rel="noopener"
        class="hover:underline"
      >
        Web3Templates
      </a>
    </p>
  </footer>
</template>
