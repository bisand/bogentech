<script setup>
definePageMeta({
  layout: "landing",
  alias: ["/en/about"],
});

const { t, link } = useLang();
usePageMeta(
  ["Om oss · BogenTech", "About us · BogenTech"],
  ["BogenTech er et lite produktstudio i Tønsberg med tiår med erfaring fra programvareutvikling, innebygd Linux og mikrokontrollere.",
   "BogenTech is a small product studio in Tønsberg, Norway, with decades of experience in software development, embedded Linux and microcontrollers."],
);
</script>

<template>
  <LandingContainer class="mt-32 px-10">
    <LandingSectionhead>
      <template v-slot:title>{{ t("Om oss", "About us") }}</template>
      <template v-slot:desc>{{ t("Teknologi bygget på erfaring og nysgjerrighet.", "Technology built on experience and curiosity.") }}</template>
    </LandingSectionhead>

    <div class="flex flex-col gap-6 mx-auto max-w-3xl mt-16 text-lg leading-relaxed text-brand-muted">
      <h2 class="font-bold text-3xl text-brand-ink dark:text-white">{{ t("Bak BogenTech", "Behind BogenTech") }}</h2>
      <p>
        {{ t(
          "BogenTech er et lite produktstudio i Tønsberg. Vi har tiår med erfaring fra programvareutvikling, og en nysgjerrighet på teknologi som går mye lenger tilbake.",
          "BogenTech is a small product studio in Tønsberg, Norway. We bring decades of software development experience, and a curiosity about technology that goes back much further.",
        ) }}
      </p>
      <p>
        {{ t(
          "Arbeidet spenner fra skytjenester og fagsystemer til drivere og innebygd Linux, og vi trives like godt med mikrokontrollere og sensorer som med kode.",
          "Our work ranges from cloud services and business systems to drivers and embedded Linux, and we are as much at home with microcontrollers and sensors as with code.",
        ) }}
      </p>
      <p>
        {{ t(
          "Mange av produktene våre startet som noe vi selv trengte, og mye av det er åpen kildekode. Vi bygger egne produkter og tar på oss oppdrag, gjerne der programvare møter fysiske ting.",
          "Many of our products started as something we needed ourselves, and much of it is open source. We build our own products and take on client work, especially where software meets physical things.",
        ) }}
      </p>
      <div class="flex flex-wrap gap-x-6 gap-y-2 text-base">
        <NuxtLink :to="link('/') + '#arbeid'" class="text-brand-teal hover:underline">{{ t("Se porteføljen", "See the portfolio") }} →</NuxtLink>
        <a href="https://github.com/bisand" target="_blank" rel="noopener" class="text-brand-teal hover:underline">GitHub →</a>
        <NuxtLink :to="link('/contact')" class="text-brand-teal hover:underline">{{ t("Ta kontakt", "Get in touch") }} →</NuxtLink>
      </div>
    </div>
  </LandingContainer>
</template>
