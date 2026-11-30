// Two languages without an i18n module: English pages are the Norwegian pages aliased under /en.
export function useLang() {
  const route = useRoute();
  const en = computed(() => route.path === "/en" || route.path.startsWith("/en/"));
  const t = (no: string, english: string) => (en.value ? english : no);
  const link = (p: string) => (en.value ? "/en" + (p === "/" ? "" : p) : p);
  // the same page in the other language
  const other = computed(() => (en.value ? route.path.replace(/^\/en/, "") || "/" : "/en" + (route.path === "/" ? "" : route.path)));
  return { en, t, link, other };
}
