<script setup lang="ts">
definePageMeta({ layout: "landing", alias: ["/en"] });
const { en, t, link } = useLang();
usePageMeta(
  ["BogenTech · Produktstudio", "BogenTech · Product studio"],
  ["BogenTech er et produktstudio i Tønsberg. Vi gjør idéer om til produkter folk faktisk bruker, som Kvad, RegnMed, Glugg, Networco og Alpymist.",
   "BogenTech is a product studio in Tønsberg, Norway. We turn ideas into products people actually use, like Kvad, RegnMed, Glugg, Networco and Alpymist."],
);

const products = [
  { name: "Kvad", url: "https://kvad.eu", img: "/portfolio/kvad.webp", stack: ["Rust", "Metal", "SvelteKit"],
    text: "LLM-motor i Rust, skrevet fra aritmetikken og opp. Kjører språk-, bilde- og videomodeller lokalt på Mac, med web-UI, CLI og OpenAI-kompatibelt API.",
    en: "LLM engine in Rust, written from the arithmetic up. Runs language, image and video models locally on your Mac, with a web UI, CLI and an OpenAI-compatible API." },
  { name: "RegnMed", url: "https://www.regnmed.no", img: "/portfolio/regnmed.webp", stack: ["Rust", "PostgreSQL", "Astro"],
    text: "Regnskap du kan etterprøve, med åpen kildekode. Regnskapsfører og kunde jobber i den samme levende hovedboken, AI-agenter er brukere som alle andre, og brukere koster aldri ekstra.",
    en: "Accounting you can verify, with open source code. Accountant and client work in the same live ledger, AI agents are users like everyone else, and users never cost extra." },
  { name: "Glugg", url: "https://www.glugg.no", img: "/portfolio/glugg.webp", stack: ["Rust", "Web", "iOS"],
    text: "Ende-til-ende-krypterte videomøter i nettleseren og på iPhone, med kalender og bookingside. Gjester trenger ingen konto, og serverne står i EU.",
    en: "End-to-end encrypted video meetings in the browser and on iPhone, with calendar and booking page. Guests need no account, and the servers are in the EU." },
  { name: "Networco", url: "https://networco.no", img: "/portfolio/networco.webp", stack: ["Next.js", ".NET", "Go", "iOS", "Android"],
    text: "HR-tech for korttidsjobber som kobler arbeidsgivere med unge som vil jobbe. Søknad, chat, videointervju og onboarding i én app, på nett, iOS og Android.",
    en: "HR tech for short-term jobs that connects employers with young people who want to work. Applications, chat, video interviews and onboarding in one app, on the web, iOS and Android." },
  { name: "DeniseUI", url: "https://deniseui.eu", img: "/portfolio/deniseui.webp", stack: ["Rust", "wgpu", "WASM"],
    text: "UI-verktøysett i Rust som tegner rett til skjermen på innebygd Linux uten skrivebordsmiljø, med en visuell skjemadesigner.",
    en: "UI toolkit in Rust that draws straight to the screen on embedded Linux with no desktop environment, plus a visual form designer." },
  { name: "Alpymist", url: "https://alpymist.org", img: "/portfolio/alpymist.webp", stack: ["Alpine", "Wayland", "Rust"],
    text: "Linux-distribusjon bygget på Alpine, med et ferdig kuratert Hyprland-skrivebord. Sikker som standard, levert kun som signerte pakker.",
    en: "Linux distribution built on Alpine, with a curated Hyprland desktop out of the box. Secure by default, shipped only as signed packages." },
  { name: "Oldpad", url: "https://bisand.github.io/oldpad/", img: "/portfolio/oldpad.webp", stack: ["Rust", "Homey", "Home Assistant"],
    text: "Gjør en gammel iPad eller Kindle om til et veggpanel for lys, varme, musikk og vær. Gratis, åpen kildekode og selvhostet.",
    en: "Turns an old iPad or Kindle into a wall panel for lights, heating, music and weather. Free, open source and self-hosted." },
  { name: "ctail", url: "https://bisand.github.io/ctail/", img: "/portfolio/ctail.webp", stack: ["Rust", "Swift", "macOS"],
    text: "Native logg-tailer for macOS: tail -f med regex-farger, faner, søk og AI-assistent. Åpner gigabytefiler på et øyeblikk.",
    en: "Native log tailer for macOS: tail -f with regex colours, tabs, search and an AI assistant. Opens gigabyte files instantly." },
  { name: "Squint", url: "https://github.com/bisand/squint", img: "/portfolio/squint.webp", icon: true, stack: ["Rust", "macOS", "Windows", "Linux"],
    text: "Teksteditor for filer som er for store for teksteditorer. Åpner filer i alle størrelser på et øyeblikk, med syntaksutheving, og lar deg endre og lagre.",
    en: "A text editor for files too big for text editors. Opens files of any size instantly, with syntax highlighting, and lets you edit and save." },
  { name: "myenergi for Homey", url: "https://homey.app/a/net.biseth.myenergi/", img: "/portfolio/homey-myenergi.webp", stack: ["Homey", "TypeScript"],
    text: "Homey-app som overvåker og styrer Zappi, Eddi, Harvi og Libbi fra myenergi. Lad bilen eller varm opp vannet når strømmen er billigst, eller når solcellene leverer.",
    en: "Homey app that monitors and controls myenergi's Zappi, Eddi, Harvi and Libbi. Charge the car or heat the water when power is cheapest, or when the solar panels deliver." },
  { name: "tibber-api", url: "https://github.com/bisand/tibber-api", img: "/portfolio/tibber-api.webp", stack: ["TypeScript", "Node.js", "GraphQL"],
    text: "Åpen kildekode-bibliotek for Node.js som henter priser og forbruk fra Tibber API, og sanntidsdata fra Tibber Pulse.",
    en: "Open-source Node.js library that fetches prices and consumption from the Tibber API, and live data from Tibber Pulse." },
  { name: "Tibber for Node-RED", url: "https://flows.nodered.org/node/node-red-contrib-tibber-api", img: "/portfolio/node-red-tibber.webp", stack: ["Node-RED", "Node.js"],
    text: "Node-RED-noder som henter strømpriser og forbruk fra Tibber, og strømmer sanntidsdata fra Tibber Pulse rett inn i automasjonene dine.",
    en: "Node-RED nodes that fetch power prices and consumption from Tibber, and stream live data from Tibber Pulse straight into your automations." },
];

// The portfolio as structured data, so search engines and agents can read the products without parsing the page.
useHead(() => ({
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t("BogenTechs portefølje", "BogenTech portfolio"),
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "SoftwareApplication", name: p.name, url: p.url, description: en.value ? p.en : p.text,
        creator: { "@id": "https://www.bogentech.no/#org" } },
    })),
  }) }],
}));
const host = (u: string) => new URL(u).host + new URL(u).pathname.replace(/\/$/, "");

const heroWords = computed(() => t("Vi gjør idéer om til produkter folk faktisk bruker.", "We turn ideas into products people actually use.").split(" "));
const morphWords = computed(() => t("Neste produkt starter med en idé.", "The next product starts with an idea.").split(" "));

// showcase: one product at a time, pausable (WCAG 2.2.2)
const current = ref(0);
const paused = ref(false);
const offscreen = ref(false);
const HOLD = 4500;
let timer: ReturnType<typeof setTimeout> | undefined;
function run() {
  clearTimeout(timer);
  if (paused.value || offscreen.value) return;
  timer = setTimeout(() => { current.value = (current.value + 1) % products.length; run(); }, HOLD);
}
watch([paused, offscreen], run);

const root = ref<HTMLElement>();
const morph = ref<HTMLElement>();
const bigword = ref<HTMLElement>();
const cleanups: (() => void)[] = [];

onMounted(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  const el = root.value!;
  el.classList.add("is-live");

  // pop in when entering, out again when leaving
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) en.target.classList.toggle("is-in", en.isIntersecting);
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
  el.querySelectorAll(".rv").forEach((n) => io.observe(n));

  const showcase = el.querySelector(".showcase")!;
  const sio = new IntersectionObserver(([en]) => (offscreen.value = !en.isIntersecting), { threshold: 0.2 });
  sio.observe(showcase);
  run();

  // scroll-driven: giant word fill + morph card
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const map = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
  let raf = 0;
  function update() {
    raf = 0;
    const b = bigword.value!.getBoundingClientRect();
    bigword.value!.style.setProperty("--p", clamp01((innerHeight - b.top) / (innerHeight + b.height) * 1.6 - 0.25).toFixed(3));

    const m = morph.value!;
    const card = m.querySelector<HTMLElement>(".morph__card")!;
    const r = m.getBoundingClientRect();
    const p = clamp01(-r.top / Math.max(1, r.height - innerHeight));
    const grow = ease(map(p, 0.04, 0.34));
    const W = card.offsetWidth, H = card.offsetHeight, s = Math.min(96, W, H);
    card.style.setProperty("--ix", ((W - s) / 2 * (1 - grow)).toFixed(1) + "px");
    card.style.setProperty("--iy", ((H - s) / 2 * (1 - grow)).toFixed(1) + "px");
    card.style.setProperty("--my", (-Math.min(H / 2 - 72, H * 0.34) * ease(map(p, 0.22, 0.38))).toFixed(1) + "px");
    card.style.setProperty("--wp", (map(p, 0.36, 0.75) * (morphWords.value.length + 2)).toFixed(3));
    card.style.setProperty("--bo", map(p, 0.3, 0.36).toFixed(3));
    m.classList.toggle("is-done", p > 0.75);
  }
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue, { passive: true });
  update();
  cleanups.push(() => { io.disconnect(); sio.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(raf); });
});
onBeforeUnmount(() => { clearTimeout(timer); cleanups.forEach((f) => f()); });

</script>

<template>
  <div ref="root" class="home">
    <!-- hero -->
    <section class="max-w-screen-xl mx-auto px-6 lg:px-10 pt-36 lg:pt-44 pb-20 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
      <div>
        <p class="rv text-brand-teal dark:text-brand-aqua font-semibold tracking-widest text-sm uppercase">BogenTech · {{ t("Produktstudio", "Product studio") }}</p>
        <h1 class="mt-6 text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]">
          <span v-for="(w, i) in heroWords" :key="i" class="rv inline-block mr-[0.25em]" :style="{ '--d': i + 1 }">{{ w }}</span>
        </h1>
        <p class="rv mt-8 max-w-xl text-lg text-brand-muted dark:text-brand-pale" style="--d: 10">
          {{ t("Alt starter med en idé. Vi tar den fra skisse til lansert produkt: arkitektur, kode, design og drift.",
               "Everything starts with an idea. We take it from sketch to shipped product: architecture, code, design and operations.") }}
        </p>
        <div class="rv mt-10 flex flex-wrap gap-3" style="--d: 11">
          <LandingLink href="#arbeid">{{ t("Se arbeidet vårt", "See our work") }} ↓</LandingLink>
          <LandingLink :href="link('/contact')" styleName="outline">{{ t("Ta kontakt", "Get in touch") }}</LandingLink>
        </div>
      </div>

      <div class="rv" style="--d: 4"><!-- rv on a wrapper: Vue's class binding below would wipe is-in -->
      <div class="showcase" :class="{ 'is-paused': paused || offscreen }">
        <div class="showcase__bars" aria-hidden="true">
          <i v-for="(p, i) in products" :key="p.name" :class="{ 'is-done': i < current, 'is-on': i === current }" :style="{ '--hold': HOLD + 'ms' }" />
        </div>
        <div class="showcase__stage">
          <a v-for="(p, i) in products" :key="p.name" :href="p.url" target="_blank" rel="noopener"
             class="showcase__set" :class="{ 'is-on': i === current }" :aria-hidden="i !== current" :tabindex="i === current ? 0 : -1">
            <span class="win">
              <span class="win__bar"><b /><b /><b /><span class="win__url">{{ host(p.url) }}</span></span>
              <span v-if="p.icon" class="win__icon"><img :src="p.img" alt="" /></span>
              <img v-else :src="p.img" :alt="t(`Skjermbilde av ${p.name}`, `Screenshot of ${p.name}`)" class="win__img" />
            </span>
            <span class="showcase__name">{{ p.name }}</span>
          </a>
        </div>
        <button class="showcase__pause" :aria-pressed="paused" :aria-label="paused ? t('Spill av utstillingen', 'Play the showcase') : t('Sett utstillingen på pause', 'Pause the showcase')" @click="paused = !paused">
          {{ paused ? "▶" : "❚❚" }}
        </button>
      </div>
      </div>
    </section>


    <!-- portfolio -->
    <section id="arbeid" class="max-w-screen-xl mx-auto px-6 lg:px-10 pt-12 pb-28 scroll-mt-24">
      <div class="rv flex flex-wrap items-end justify-between gap-6">
        <h2 class="text-3xl lg:text-5xl font-bold tracking-tight">{{ t("Vår portefølje", "Our portfolio") }}</h2>
        <p class="text-brand-muted dark:text-brand-pale max-w-sm">
          {{ t("Produkter og verktøy vi har bygget, fra idé til lansering.", "Products and tools we have built, from idea to launch.") }}
        </p>
      </div>

      <div class="mt-16 grid md:grid-cols-2 gap-x-10 gap-y-20">
        <a v-for="(p, i) in products" :key="p.name" :href="p.url" target="_blank" rel="noopener"
           class="rv card group" :class="i % 2 ? 'md:mt-24' : ''">
          <span class="card__vis">
            <span v-if="p.icon" class="win__icon"><img :src="p.img" alt="" /></span>
            <img v-else :src="p.img" :alt="t(`Skjermbilde av ${p.name}`, `Screenshot of ${p.name}`)" loading="lazy" />
          </span>
          <span class="mt-6 flex items-baseline justify-between gap-4">
            <span class="text-2xl font-bold">{{ p.name }}</span>
            <span class="text-sm text-brand-teal dark:text-brand-aqua group-hover:underline">{{ host(p.url) }} ↗</span>
          </span>
          <span class="mt-3 block text-brand-muted dark:text-brand-pale leading-relaxed">{{ en ? p.en : p.text }}</span>
          <span class="mt-4 flex flex-wrap gap-2">
            <span v-for="s in p.stack" :key="s" class="chip">{{ s }}</span>
          </span>
        </a>
      </div>
    </section>

    <!-- giant word, filled by scroll -->
    <section ref="bigword" class="bigword px-4 py-16 overflow-hidden" :aria-label="t('Idé til produkt', 'Idea to product')">
      <p class="bigword__text" aria-hidden="true">{{ t("IDÉ→PRODUKT", "IDEA→PRODUCT") }}</p>
    </section>

    <!-- steps -->
    <section class="max-w-screen-xl mx-auto px-6 lg:px-10 py-28">
      <h2 class="rv text-3xl lg:text-5xl font-bold tracking-tight">{{ t("Fra skisse til lansering", "From sketch to launch") }}</h2>
      <ol class="mt-16 grid md:grid-cols-3 gap-10">
        <li v-for="(s, i) in en ? [
          { t: 'Idea', b: 'We find the problem worth solving, and sketch the smallest version that solves it.' },
          { t: 'Build', b: 'Software that is fast, secure and stable from day one. Short cycles, real users early, no decoration that is not needed.' },
          { t: 'Launch', b: 'Website, distribution and operations. The product out in the world, and we stay on board.' },
        ] : [
          { t: 'Idé', b: 'Vi finner problemet som er verdt å løse, og skisserer den minste versjonen som løser det.' },
          { t: 'Bygg', b: 'Programvare som er rask, sikker og stabil fra første dag. Korte runder, ekte brukere tidlig, ingen pynt som ikke trengs.' },
          { t: 'Lansering', b: 'Nettside, distribusjon og drift. Produktet ut i verden, og vi blir med videre.' },
        ]" :key="s.t" class="rv step" :style="{ '--d': i * 2 }">
          <span class="step__n">0{{ i + 1 }}</span>
          <h3 class="mt-4 text-2xl font-bold">{{ s.t }}</h3>
          <p class="mt-3 text-brand-muted dark:text-brand-pale leading-relaxed">{{ s.b }}</p>
        </li>
      </ol>
    </section>

    <!-- morph CTA: mark grows into a card, words appear -->
    <section ref="morph" class="morph">
      <div class="morph__pin">
        <div class="morph__card" :style="{ '--n': morphWords.length }">
          <img src="/brand/bogentech-mark-on-dark.svg" alt="" class="morph__mark" />
          <div class="morph__body">
            <p class="morph__title">
              <span v-for="(w, i) in morphWords" :key="i" class="w inline-block mr-[0.25em]" :style="{ '--i': i }">{{ w }}</span>
            </p>
            <p class="morph__sub">{{ t("Har du en? La oss ta en prat.", "Got one? Let's talk.") }}</p>
            <LandingLink :href="link('/contact')" styleName="inverted" class="morph__btn">{{ t("Kontakt oss", "Contact us") }}</LandingLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { --ease: cubic-bezier(.2, .7, .2, 1); }

/* reveal: in on enter, out on leave */
.rv { transition: opacity .8s var(--ease), transform .9s var(--ease), filter .8s var(--ease); transition-delay: calc(var(--d, 0) * 70ms); }
.is-live .rv:not(.is-in) { opacity: 0; transform: translateY(24px) scale(.98); filter: blur(8px); transition-delay: 0ms; }

/* showcase */
.showcase { position: relative; }
.showcase__bars { display: flex; gap: 6px; margin-bottom: 14px; }
.showcase__bars i { flex: 1; height: 3px; border-radius: 3px; background: rgb(127 127 127 / .25); overflow: hidden; position: relative; }
.showcase__bars i::after { content: ""; position: absolute; inset: 0; background: #1C7C8C; transform: scaleX(0); transform-origin: left; }
.showcase__bars i.is-done::after { transform: scaleX(1); }
.showcase__bars i.is-on::after { animation: fill var(--hold) linear forwards; }
.is-paused .showcase__bars i.is-on::after { animation-play-state: paused; }
@keyframes fill { to { transform: scaleX(1); } }
.showcase__stage { display: grid; }
.showcase__set { grid-area: 1 / 1; opacity: 0; transform: translateY(18px) scale(.96) rotate(-1deg); filter: blur(10px); transition: all .9s var(--ease); pointer-events: none; }
.showcase__set.is-on { opacity: 1; transform: none; filter: none; pointer-events: auto; }
.showcase__name { display: block; margin-top: 14px; font-weight: 700; font-size: 1.25rem; }
.showcase__pause { position: absolute; right: 0; bottom: 4px; width: 36px; height: 36px; border-radius: 999px; font-size: 11px; border: 1px solid rgb(127 127 127 / .35); }
.showcase__pause:hover { border-color: #1C7C8C; }

.win { display: block; border-radius: 14px; overflow: hidden; border: 1px solid rgb(127 127 127 / .25); background: #0B1620; box-shadow: 0 30px 80px -30px rgb(11 22 32 / .55); }
.win__bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; background: #0F2A3D; }
.win__bar b { width: 9px; height: 9px; border-radius: 50%; background: #43A0AC; opacity: .6; }
.win__url { margin-left: 10px; font-size: 11px; color: #B2E8EB; opacity: .8; }
.win__img { display: block; width: 100%; aspect-ratio: 16 / 9.5; object-fit: cover; object-position: top; }
.win__icon { display: grid; place-items: center; aspect-ratio: 16 / 9.5; background: radial-gradient(80% 90% at 50% 20%, #17667C, #0B1620); }
.win__icon img, .card__vis .win__icon img { width: 26%; aspect-ratio: auto; border-radius: 22%; transform: none; }


/* cards */
.card { display: block; }
.card__vis { display: block; border-radius: 18px; overflow: hidden; border: 1px solid rgb(127 127 127 / .2); background: #0B1620; }
.card__vis img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; transition: transform 1.2s var(--ease); }
.card__vis .win__icon { aspect-ratio: 16 / 10; transition: transform 1.2s var(--ease); }
.card:hover .card__vis img, .card:hover .card__vis .win__icon { transform: scale(1.05); }
.chip { font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid rgb(127 127 127 / .35); }

/* giant word: outline that fills left to right as you scroll */
/* padding grows the background box so the fill reaches accents (É) above the tight line box; negative margin keeps layout */
.bigword__text { margin: -.2em 0; padding: .2em 0; text-align: center; font-weight: 700; letter-spacing: -0.06em; line-height: .9; white-space: nowrap;
  font-size: clamp(48px, 13.5vw, 220px);
  color: transparent; -webkit-text-stroke: 1px rgb(28 124 140 / .45);
  background: linear-gradient(90deg, #1C7C8C calc(var(--p, 1) * 100%), transparent calc(var(--p, 1) * 100%));
  -webkit-background-clip: text; background-clip: text; }

/* steps */
.step { border-top: 1px solid rgb(127 127 127 / .3); padding-top: 24px; }
.step__n { font-size: 14px; color: #1C7C8C; font-weight: 600; }

/* morph */
.morph__pin { display: grid; place-items: center; padding: 80px 24px; }
.morph__card { position: relative; width: min(1180px, calc(100vw - 48px)); min-height: min(600px, 78svh); border-radius: 32px; display: grid; place-items: center; text-align: center; overflow: hidden;
  background: radial-gradient(120% 90% at 50% 0%, #61BCC5, #1C7C8C 55%, #17667C); color: #fff; padding: clamp(28px, 5vw, 72px); }
.morph__mark { position: absolute; left: 50%; top: 64px; width: 56px; height: 56px; translate: -50% -50%; }
.morph__body { display: grid; justify-items: center; gap: 24px; max-width: 900px; }
.morph__title { font-size: clamp(34px, 5vw, 72px); line-height: 1.04; letter-spacing: -0.04em; font-weight: 700; }
.morph__sub { font-size: clamp(17px, 1.5vw, 20px); color: rgb(255 255 255 / .85); }

.is-live .morph { height: 300vh; }
.is-live .morph__pin { position: sticky; top: 0; height: 100svh; padding: 0; overflow: hidden; }
.is-live .morph__card { clip-path: inset(var(--iy, 0px) var(--ix, 0px) round 28px); will-change: clip-path; }
.is-live .morph__mark { top: 50%; translate: -50% calc(-50% + var(--my, 0px)); }
.is-live .morph__body { opacity: var(--bo, 0); }
.is-live .morph .w { opacity: clamp(.08, calc(var(--wp, 0) - var(--i)), 1); filter: blur(calc((1 - clamp(0, calc(var(--wp, 0) - var(--i)), 1)) * 6px)); }
.is-live .morph :is(.morph__sub, .morph__btn) { opacity: clamp(0, calc(var(--wp, 0) - var(--n) - .5), 1); }
.is-live .morph:not(.is-done) .morph__btn { pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .showcase__bars i.is-on::after { animation: none; }
  .showcase__set { transition: none; }
}
</style>
