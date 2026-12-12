export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Hide placeholder items in production (see showPlaceholders in config/site.ts). */
export function visible<T extends { placeholder?: boolean }>(items: T[], showPlaceholders: boolean) {
  return items.filter((i) => showPlaceholders || !i.placeholder);
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}
