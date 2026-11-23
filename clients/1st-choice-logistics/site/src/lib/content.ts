/**
 * Three helpers every template uses to print content rather than carry it.
 *
 *   fact(site, text)   expands {facts.key} inside a string from site.facts, so
 *                      a number lives once in site.yaml and a sentence that
 *                      mentions it never has to be edited when it changes
 *   byId(page)         a page's sections keyed by id, so a template reaches
 *                      s.hero.headline rather than sections[0].headline
 *   action(site, key)  one action by key, for its label and target
 */
import type { CollectionEntry } from "astro:content";

type Site = CollectionEntry<"site">["data"];
type Page = CollectionEntry<"pages">["data"];
type Section = Page["sections"][number];

const SITE_FIELDS = ["name", "place", "tagline", "phone", "email", "address"] as const;

export function fact(site: Site, text: string | undefined): string {
  if (!text) return "";
  return text
    .replace(/\{facts\.([a-z0-9_]+)\}/g, (_m, k: string) => site.facts[k] ?? `[${k}]`)
    .replace(/\{site\.([a-z_]+)\}/g, (_m, k: string) =>
      (SITE_FIELDS as readonly string[]).includes(k) ? String(site[k as (typeof SITE_FIELDS)[number]] ?? "") : `[site.${k}]`,
    );
}

export function byId(page: Page): Record<string, Section> {
  return Object.fromEntries(page.sections.map((s) => [s.id, s]));
}

export function action(site: Site, key: string) {
  const a = site.actions.find((x) => x.key === key);
  if (!a) throw new Error(`site.yaml has no action with key "${key}"`);
  return a;
}

export function primaryAction(site: Site) {
  return site.actions.find((x) => x.primary) ?? site.actions[0];
}
