import type { NavItem } from "./types";

/**
 * Menus saved before captions existed have none. This fills them in from the
 * built-in menu by matching the link name, so editors see (and the site shows)
 * the same captions.
 */
export function fillNavDescriptions(nav: NavItem[], defaults: NavItem[]): NavItem[] {
  const captions = new Map<string, string>();
  const collect = (items: NavItem[]) =>
    items.forEach((item) => {
      if (item.description) captions.set(item.label, item.description);
      if (item.items) collect(item.items);
    });
  collect(defaults);

  const fill = (items: NavItem[]): NavItem[] =>
    items.map((item) => ({
      ...item,
      description: item.description || captions.get(item.label),
      ...(item.items && { items: fill(item.items) }),
    }));
  return fill(nav);
}
