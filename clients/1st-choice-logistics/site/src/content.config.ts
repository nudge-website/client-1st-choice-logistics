/**
 * The content model. Every word a visitor reads lives under src/content/ as a
 * data file; the templates under src/pages/ and src/components/ read it and
 * decide only how it looks. A content change never touches a template, and
 * a design change never touches content. scripts/lint.py fails a page that
 * carries a literal headline or paragraph, which is what keeps the two apart.
 *
 * Five collections, the same five for every client:
 *
 *   site      one entry, the facts every page shares: name, phone, address,
 *             the actions and their one label each, the nav, the footer
 *   pages     one entry per page in brief.pages: the meta pair and the
 *             sections, in order, each carrying its own words and images
 *   items     the things this business has more than one of: rooms, services,
 *             menu items, team members, listings. `kind` says which
 *   reviews   real reviewers only, named
 *   faqs      question and answer pairs, optionally grouped
 *
 * Images are referenced relative to the data file that names them and resolve
 * to src/assets/, so they go through the build (converted, hashed, cached for
 * a year at the edge) rather than being dropped into public/ as a bare file.
 *
 * scripts/content.mjs check <slug> is what the copy gate runs over this tree;
 * scripts/content.mjs render <slug> writes copy.md from it for review; and
 * scripts/content.mjs set <slug> <path> <value> changes one field, which is
 * how a phone number changes without anybody opening a template.
 */
import { defineCollection, z, type ImageFunction } from "astro:content";
import { glob } from "astro/loaders";

const action = z.object({
  key: z.string(),
  label: z.string(),
  target: z.string(),
  intent: z.string().optional(),
  primary: z.boolean().default(false),
});

const link = z.object({
  href: z.string(),
  label: z.string(),
  key: z.string().optional(), // matches a page's nav_key, for aria-current
});

// A nav entry that may open a dropdown of its own links (operator, 2026-11-30:
// a Services menu and a Who We Serve menu). An entry with children is a menu,
// and its own href is where a visitor lands without opening it.
const navItem = link.extend({
  children: z.array(link).default([]),
});

// A titled column of links, for the footer.
const linkColumn = z.object({
  heading: z.string(),
  links: z.array(link).default([]),
});

// One picture: the file, the alt text that is content rather than markup, an
// optional caption that carries a benefit, and whether it is a stand in.
const picture = (image: ImageFunction) =>
  z.object({
    src: image(),
    alt: z.string(),
    caption: z.string().optional(),
    placeholder: z.boolean().default(false),
    generated: z.string().optional(), // "gemini" when it was made rather than taken
  });

// A section of a page. `kind` names the layout family so a template can switch
// on it; every other field is words the template prints. Fields a section
// does not use are simply absent.
const section = (image: ImageFunction) =>
  z.object({
    id: z.string(),
    kind: z.string().optional(),
    eyebrow: z.string().optional(),
    headline: z.string().optional(),
    lede: z.string().optional(),
    body: z.array(z.string()).default([]), // paragraphs, in order
    list: z.array(z.string()).default([]), // a plain bulleted or numbered list
    items: z
      .array(
        z.object({
          title: z.string().optional(),
          body: z.string().optional(),
          icon: z.string().optional(),
          href: z.string().optional(),
          label: z.string().optional(),
          options: z.array(z.string()).default([]), // a form field's choices (quote.form container sizes, 2026-11-26)
          list: z.array(z.string()).default([]), // a short list inside one item (a panel's capabilities, 2026-11-30)
          eyebrow: z.string().optional(),
          error: z.string().optional(), // a form field's message when it is missing or invalid (2026-11-30)
          link: link.optional(), // a button or quiet link out of one item (who we serve panels, 2026-11-30)
          image: picture(image).optional(),
          placeholder: z.boolean().default(false),
        }),
      )
      .default([]),
    image: picture(image).optional(),
    images: z.array(picture(image)).default([]),
    label: z.string().optional(), // a short label on a sub block, such as a panel heading
    cta: z.string().optional(), // an action key from site.actions
    link: link.optional(), // a quiet link out of the section
    links: z.array(link).default([]), // more than one link out (2026-11-30)
    subhead: z.string().optional(), // a second, smaller heading line under the headline
    groups: z
      .array(
        z.object({
          id: z.string().optional(),
          eyebrow: z.string().optional(),
          headline: z.string().optional(),
          lede: z.string().optional(),
          body: z.array(z.string()).default([]),
          list: z.array(z.string()).default([]),
          note: z.string().optional(),
          image: picture(image).optional(),
        }),
      )
      .default([]), // sub blocks of one section, each with its own heading and list (2026-11-30)
    note: z.string().optional(),
    fine: z.string().optional(),
    placeholder: z.boolean().default(false),
  });

const site = defineCollection({
  loader: glob({ pattern: "site.yaml", base: "./src/content/site" }),
  schema: z.object({
    name: z.string(),
    place: z.string().optional(),
    tagline: z.string().optional(),
    phone: z.string().optional(),
    phone_href: z.string().optional(),
    email: z.string().optional(),
    // Where form leads are emailed, when it is not the public address above:
    // one address, or a list when several people get every lead.
    // Never printed on a page; read only by src/lib/forms.ts.
    forms_to: z.union([z.string(), z.array(z.string()).min(1)]).optional(),
    address: z.string().optional(),
    hours: z.array(z.string()).default([]),
    actions: z.array(action).min(1),
    // The brand line the client asked to be shown throughout (2026-11-30).
    motto: z.string().optional(),
    nav: z.array(navItem).default([]),
    // The response targets, the client's own (brief.proof, 2026-11-30), shown
    // by ui/Commitments.astro on home, about, partners and quote.
    commitments: z
      .object({
        headline: z.string(),
        items: z.array(z.object({ figure: z.string(), unit: z.string().optional(), title: z.string(), body: z.string(), icon: z.string().optional() })).default([]),
        line: z.object({ title: z.string(), body: z.string(), icon: z.string().optional() }).optional(),
        note: z.string().optional(),
      })
      .optional(),
    footer: z
      .object({
        line: z.string().optional(),
        pages: z.array(link).default([]),
        columns: z.array(linkColumn).default([]),
        // Their own profiles elsewhere, linked from every footer (the website
        // check's "keep" line: LinkedIn and Facebook, from the old site).
        social: z.array(link).default([]),
        fine: z.string().optional(),
        signup: z
          .object({
            heading: z.string().optional(),
            label: z.string().optional(),
            button: z.string().optional(),
            note: z.string().optional(),
            placeholder: z.boolean().default(false),
          })
          .optional(),
      })
      .default({}),
    // What a form says once it is sent, or when it could not be (src/lib/forms.ts).
    forms: z
      .object({
        sent: z.string().optional(),
        subscribed: z.string().optional(),
        failed: z.string().optional(),
      })
      .default({}),
    voice: z
      .object({ tone: z.string().optional(), reading_level: z.string().optional() })
      .default({}),
    // Client specific facts, each with the proof behind it in brief.proof:
    // units, pet_fee, cancellation, opening_year. Free keys, string values.
    facts: z.record(z.string()).default({}),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/pages" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // the <title>, at most 60 characters
      description: z.string(), // the meta description, at most 155
      nav_key: z.string().optional(),
      sections: z.array(section(image)).min(1),
    }),
});

const items = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/items" }),
  schema: ({ image }) =>
    z.object({
      kind: z.string(), // room | service | dish | person | listing | ...
      order: z.number().default(0),
      name: z.string(),
      detail: z.string().optional(),
      blurb: z.string().optional(),
      icon: z.string().optional(),
      href: z.string().optional(),
      image: picture(image).optional(),
      facts: z.record(z.string()).default({}),
    }),
});

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/reviews" }),
  schema: z.object({
    name: z.string(),
    quote: z.string(),
    source: z.string().optional(),
    url: z.string().optional(), // the original, linked from the quote (Google reviews, 2026-11-30)
    date: z.string().optional(),
    order: z.number().default(0),
    home: z.boolean().default(false), // featured on the home page
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/faqs" }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    group: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { site, pages, items, reviews, faqs };
