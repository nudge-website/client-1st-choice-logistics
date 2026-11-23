# Content

Every word a visitor reads is in this folder, as data. The templates under
`src/pages/` and `src/components/` read it and decide only how it looks.

| Folder | Holds | Read with |
|---|---|---|
| `site/site.yaml` | the facts every page shares: name, phone, address, the actions, nav, footer | `getEntry("site", "site")` |
| `pages/<page>.yaml` | the meta pair and that page's sections, in order, each with its words and images | `getEntry("pages", "<page>")` |
| `items/*.yaml` | the things this business has more than one of, with `kind` saying which | `getCollection("items", i => i.data.kind === "room")` |
| `reviews/*.yaml` | real reviewers, named | `getCollection("reviews")` |
| `faqs/*.yaml` | question and answer pairs | `getCollection("faqs")` |

Three rules the linter and the copy gate enforce:

1. A page template carries no literal headline, paragraph or caption. It prints
   a field. `scripts/lint.py` fails `inline-prose` otherwise.
2. No em or en dashes anywhere in here.
3. Every action label is one of `site.actions`, spelled identically.

To change one thing without opening anything:

```bash
node scripts/content.mjs set <slug> site.phone "209-215-2995"
node scripts/content.mjs set <slug> pages.home.sections.hero.headline "..."
node scripts/content.mjs set <slug> items.queen.detail "One queen bed"
```

Then `npm run build`. `scripts/content.mjs render <slug>` writes `copy.md`
from this folder for review; it is generated and never edited by hand.

## And the design side

The same split holds for how things look. Each section of a page is its own
file at `src/components/sections/<page>-<id>.astro`, named by the section's id
in the page's content file, with its own scoped style. The page only composes
them. Shared pieces (the bar, the footer, buttons) live in `src/components/ui/`;
colour, type and spacing in `src/styles/tokens.css`.

So every change has one address, and `scripts/patch-check.mjs` proves a change
stayed inside it:

```bash
node scripts/patch-check.mjs map <slug>
node scripts/patch-check.mjs resolve <slug> section:home.hero
node scripts/patch-check.mjs check <slug> --target section:home.hero
```
