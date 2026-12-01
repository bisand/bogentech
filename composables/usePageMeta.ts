// Title and description for a page, in the current language, also used for share cards.
export function usePageMeta(title: [string, string], description: [string, string]) {
  const { t } = useLang();
  const tt = () => t(...title);
  const dd = () => t(...description);
  useSeoMeta({ title: tt, description: dd, ogTitle: tt, ogDescription: dd });
}
