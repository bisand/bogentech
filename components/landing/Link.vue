<script setup lang="ts">
interface Props {
  href: string;
  size?: "md" | "lg";
  block?: boolean;
  styleName?: "outline" | "primary" | "inverted" | "muted";
  className?: string;
  [x: string]: any;
}

const props = withDefaults(defineProps<Props>(), {
  size: "lg",
  styleName: "primary",
});

const styleName = props.styleName as keyof typeof styles;

const sizes = {
  lg: "px-5 py-2.5",
  md: "px-4 py-2",
};

const styles = {
  outline: "bg-white border-2 border-brand-teal hover:bg-brand-wash text-brand-teal dark:bg-transparent dark:border-brand-aqua dark:text-brand-aqua dark:hover:bg-brand-ink",
  primary: "bg-brand-teal text-white hover:bg-brand-deep border-2 border-transparent dark:bg-brand-mid dark:hover:bg-brand-teal dark:text-white",
  inverted: "bg-white text-brand-ink hover:bg-brand-pale border-2 border-transparent",
  muted: "bg-brand-wash hover:bg-brand-rule border-2 border-transparent",
};
</script>

<template>
  <NuxtLink
    :href="href"
    :class="[
      'rounded text-center transition focus-visible:ring-2 ring-offset-2 ring-brand-light-teal',
      block && 'w-full',
      sizes[props.size],
      styles[styleName],
    ]"
    ><slot />
  </NuxtLink>
</template>
