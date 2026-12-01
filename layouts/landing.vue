<script setup lang="ts">
const SITE = "https://www.bogentech.no";
const route = useRoute();
const { en } = useLang();

// Every page exists as /x (Norwegian) and /en/x (English); tell crawlers they are translations, not duplicates.
const base = computed(() => route.path.replace(/^\/en(?=\/|$)/, "") || "/");
const nbUrl = computed(() => SITE + base.value);
const enUrl = computed(() => SITE + "/en" + (base.value === "/" ? "" : base.value));
const canonical = computed(() => (en.value ? enUrl.value : nbUrl.value));

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE + "/#org",
  name: "BogenTech AS",
  alternateName: "BogenTech",
  url: SITE,
  logo: SITE + "/android-chrome-512x512.png",
  email: "andre@bogentech.no",
  address: { "@type": "PostalAddress", addressLocality: "Tønsberg", addressCountry: "NO" },
  identifier: { "@type": "PropertyValue", propertyID: "Organisasjonsnummer", value: "935115086" },
  sameAs: ["https://github.com/bisand", "https://medium.com/@andrebiseth"],
};

useHead(() => ({
  htmlAttrs: { lang: en.value ? "en" : "nb" },
  link: [
    { rel: "canonical", href: canonical.value },
    { rel: "alternate", hreflang: "nb", href: nbUrl.value },
    { rel: "alternate", hreflang: "en", href: enUrl.value },
    { rel: "alternate", hreflang: "x-default", href: nbUrl.value },
  ],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(org) }],
}));

useSeoMeta({
  ogSiteName: "BogenTech",
  ogType: "website",
  ogUrl: () => canonical.value,
  ogLocale: () => (en.value ? "en_GB" : "nb_NO"),
  ogImage: () => SITE + (en.value ? "/og-en.png" : "/og.png"),
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: "summary_large_image",
});
</script>

<template>
  <Backdrop />
  <LandingNavbar></LandingNavbar>
  <slot></slot>
  <LandingFooter></LandingFooter>
</template>
