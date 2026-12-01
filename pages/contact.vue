<script setup>
definePageMeta({
  layout: "landing",
  alias: ["/en/contact"],
});
const { t } = useLang();
usePageMeta(
  ["Kontakt · BogenTech", "Contact · BogenTech"],
  ["Ta kontakt med BogenTech i Tønsberg om et produkt, et oppdrag eller en idé.",
   "Get in touch with BogenTech in Tønsberg, Norway, about a product, a project or an idea."],
);
</script>

<template>
  <LandingContainer class="mt-32 px-10">
    <LandingSectionhead>
      <template v-slot:title>{{ t("Kontakt", "Contact") }}</template>
      <template v-slot:desc>{{ t("Vi er her for å hjelpe til.", "We are here to help.") }}</template>
    </LandingSectionhead>

    <div class="grid md:grid-cols-2 gap-10 mx-auto max-w-4xl mt-16">
      <div>
        <h2 class="font-medium text-2xl">
          {{ t("Kontakt BogenTech", "Contact BogenTech") }}
        </h2>
        <p class="leading-relaxed mt-3">
          {{ t("Har du spørsmål? Fyll ut skjemaet,", "Got a question? Fill in the form,") }} <br>{{ t("eller send oss en e-post.", "or send us an email.") }}
        </p>
        <div class="mt-5">
          <div class="flex items-center mt-2 space-x-2">
            <Icon class="text-brand-teal w-4 h-4" name="uil:map-marker" />
            <span>Tønsberg</span>
          </div>
          <div class="flex items-center mt-2 space-x-2">
            <Icon class="text-brand-teal w-4 h-4" name="uil:envelope" /><a
              href="mailto:andre@bogentech.no" class="hover:text-brand-teal"
              >andre@bogentech.no</a
            >
          </div>
          <!-- <div class="flex items-center mt-2 space-x-2 text-gray-600">
            <Icon class="text-gray-400 w-4 h-4" name="uil:phone" /><a
              href="tel:+1 (234) 5678 999"
              >+1 (234) 5678 999</a
            >
          </div> -->
        </div>
      </div>
      <div>
        <LandingContactform />
      </div>
    </div>
  </LandingContainer>
</template>
