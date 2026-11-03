<script setup>
const menuitems = [
  {
    title: "Hjem",
    path: "/",
    reqireAuth: false,
    external: false,
  },
  {
    title: "Dashboard",
    path: "/dashboard",
    reqireAuth: true,
    external: false,
  },
  {
    title: "Blogg",
    path: "https://medium.com/@andrebiseth",
    reqireAuth: false,
    external: true,
  },
  {
    title: "Kontakt",
    path: "/contact",
    reqireAuth: false,
    external: false,
  },
  {
    title: "Om oss",
    path: "/about",
    reqireAuth: false,
    external: false,
  },
];

const client = useKindeClient();
const auth = useAuth();
const open = ref(false);
</script>

<template>
  <LandingContainer class="">
    <header
      class="w-full max-w-screen-xl flex flex-col lg:flex-row justify-between items-center py-5 px-10 bg-white/70 dark:bg-brand-night/70 backdrop-blur-lg border-b border-brand-rule dark:border-brand-ink fixed top-0 z-50">
      <div class="flex w-full lg:w-auto items-center justify-between">
        <a href="/" class="flex items-center">
          <img src="/brand/bogentech-logo-teal.svg" alt="BogenTech" class="h-10 w-auto dark:hidden" />
          <img src="/brand/bogentech-logo-on-dark.svg" alt="BogenTech" class="h-10 w-auto hidden dark:block" />
        </a>
        <div class="block lg:hidden">
          <button @click="open = !open" class="text-gray-800 dark:text-gray-400">
            <svg fill="currentColor" class="w-4 h-4" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <title>Menu</title>
              <path v-show="open" fill-rule="evenodd" clip-rule="evenodd"
                d="M18.278 16.864a1 1 0 01-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 01-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 011.414-1.414l4.829 4.828 4.828-4.828a1 1 0 111.414 1.414l-4.828 4.829 4.828 4.828z">
              </path>
              <path v-show="!open" fill-rule="evenodd" d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"></path>
            </svg>
          </button>
        </div>
      </div>
      <nav class="w-full lg:w-auto mt-2 lg:flex lg:mt-0" :class="{ block: open, hidden: !open }">
        <ul class="flex flex-col lg:flex-row lg:gap-3">
          <li v-for="item of menuitems">
            <NuxtLink v-if="!item.reqireAuth || item.reqireAuth && auth.loggedIn" :href="item.path" @click="open = !open" :external="item.external"
              :target="item.external ? '_blank' : '_self'" class="flex lg:px-3 py-2 font-semibold text-brand-ink dark:text-brand-pale hover:text-brand-teal dark:hover:text-brand-aqua">
              {{ item.title }}
              <Icon v-if="item.external" size="0.5em" class="flex lg:px-3 py-2" name="uil:external-link-alt" />
            </NuxtLink>
          </li>
        </ul>
        <div class="lg:hidden flex items-center mt-3 gap-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50">
          <ColorModeButton />
          <LandingLink v-if="!auth.loggedIn" href="/api/login" block size="md" external>Logg inn</LandingLink>
          <LandingLink v-if="auth.loggedIn" href="/api/logout" block size="md" external>Logg ut</LandingLink>
        </div>
      </nav>
      <div>
        <div class="hidden lg:flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50">
          <ColorModeButton />
          <LandingLink v-if="!auth.loggedIn" href="/api/login" external>Logg inn</LandingLink>
          <LandingLink v-if="auth.loggedIn" href="/api/logout" external>Logg ut</LandingLink>
        </div>
      </div>
    </header>
  </LandingContainer>
</template>
