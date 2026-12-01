<script setup>
const { t, link } = useLang();

const company = computed(() => [
  { title: t("Hjem", "Home"), to: link("/") },
  { title: t("Portefølje", "Portfolio"), to: link("/") + "#arbeid" },
  { title: t("Om oss", "About"), to: link("/about") },
  { title: t("Kontakt", "Contact"), to: link("/contact") },
  { title: t("Blogg", "Blog"), to: "https://medium.com/@andrebiseth", external: true },
]);

const products = [
  { title: "Kvad", to: "https://kvad.eu" },
  { title: "RegnMed", to: "https://www.regnmed.no" },
  { title: "Glugg", to: "https://www.glugg.no" },
  { title: "Networco", to: "https://networco.no" },
  { title: "Alpymist", to: "https://alpymist.org" },
  { title: "DeniseUI", to: "https://deniseui.eu" },
  { title: "Squint", to: "https://github.com/bisand/squint" },
];
</script>

<template>
  <footer class="mt-32 border-t border-brand-muted/20">
    <LandingContainer>
      <div class="grid gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <NuxtLink :to="link('/')" class="inline-block">
            <img src="/brand/bogentech-logo-teal.svg" alt="BogenTech" class="h-9 w-auto dark:hidden" />
            <img src="/brand/bogentech-logo-on-dark.svg" alt="BogenTech" class="h-9 w-auto hidden dark:block" />
          </NuxtLink>
          <p class="mt-4 max-w-xs text-sm text-brand-muted">
            {{ t("Produktstudio i Tønsberg. Vi gjør idéer om til produkter folk faktisk bruker.", "Product studio in Tønsberg, Norway. We turn ideas into products people actually use.") }}
          </p>
        </div>

        <nav :aria-label="t('Selskap', 'Company')">
          <h2 class="text-xs font-semibold uppercase tracking-widest">{{ t("Selskap", "Company") }}</h2>
          <ul class="mt-4 space-y-2 text-sm text-brand-muted">
            <li v-for="item in company" :key="item.title">
              <NuxtLink :to="item.to" :external="item.external" :target="item.external ? '_blank' : undefined" class="hover:text-brand-teal">{{ item.title }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <nav :aria-label="t('Produkter', 'Products')">
          <h2 class="text-xs font-semibold uppercase tracking-widest">{{ t("Produkter", "Products") }}</h2>
          <ul class="mt-4 space-y-2 text-sm text-brand-muted">
            <li v-for="item in products" :key="item.title">
              <a :href="item.to" target="_blank" rel="noopener" class="hover:text-brand-teal">{{ item.title }}</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-widest">{{ t("Kontakt", "Contact") }}</h2>
          <ul class="mt-4 space-y-2 text-sm text-brand-muted">
            <li class="flex items-center gap-2"><Icon name="uil:map-marker" class="h-4 w-4 text-brand-teal" />Tønsberg, {{ t("Norge", "Norway") }}</li>
            <li class="flex items-center gap-2"><Icon name="uil:envelope" class="h-4 w-4 text-brand-teal" /><a href="mailto:andre@bogentech.no" class="hover:text-brand-teal">andre@bogentech.no</a></li>
            <li class="flex items-center gap-2"><Icon name="uil:github" class="h-4 w-4 text-brand-teal" /><a href="https://github.com/bisand" target="_blank" rel="noopener" class="hover:text-brand-teal">GitHub</a></li>
            <li class="flex items-center gap-2"><Icon name="uil:medium-m" class="h-4 w-4 text-brand-teal" /><a href="https://medium.com/@andrebiseth" target="_blank" rel="noopener" class="hover:text-brand-teal">Medium</a></li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col gap-2 border-t border-brand-muted/20 px-5 py-6 text-xs text-brand-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} BogenTech AS · {{ t("Org.nr.", "Org. no.") }} 935 115 086 · {{ t("Alle rettigheter forbeholdt.", "All rights reserved.") }}</p>
        <!-- Template attribution backlink, kept on request of the template author. -->
        <p>
          Made by <a href="https://github.com/bisand" target="_blank" rel="noopener" class="hover:underline">bisand</a>
          with attribution to <a href="https://web3templates.com" target="_blank" rel="noopener" class="hover:underline">Web3Templates</a>
        </p>
      </div>
    </LandingContainer>
  </footer>
</template>
