import { SITE } from "@/siteConfig";

export type SeoSchema = Record<string, unknown>;

export type BreadcrumbItem = {
  name: string;
  path?: string;
  url?: string;
};

type SiteReference = {
  "@id": string;
};

export const PERSON_ID = `${SITE.href}/#person`;
export const WEBSITE_ID = `${SITE.href}/#website`;

export function toAbsoluteUrl(input: string | URL): string {
  if (input instanceof URL) return input.toString();
  return new URL(input, SITE.href).toString();
}

export function buildSiteReference(id: string): SiteReference {
  return { "@id": id };
}

export function serializeSchemas(schemas: SeoSchema[] = []): string[] {
  return schemas
    .filter(Boolean)
    .map((schema) => JSON.stringify(schema, null, 2).replace(/</g, "\\u003c"));
}

export function getTwitterHandle(url?: string): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const handle = parsed.pathname.split("/").filter(Boolean)[0];
    return handle ? `@${handle}` : null;
  } catch {
    return null;
  }
}

export function buildPersonSchema(): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.fullName,
    alternateName: SITE.author,
    url: SITE.href,
    description: SITE.description,
    email: SITE.email,
    jobTitle: SITE.profession,
    knowsAbout: SITE.keywords,
    sameAs: SITE.sameAs,
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.location,
    },
  };
}

export function buildWebSiteSchema(): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.title,
    alternateName: SITE.fullName,
    description: SITE.description,
    url: SITE.href,
    publisher: buildSiteReference(PERSON_ID),
    inLanguage: SITE.locale,
  };
}

export function buildProfilePageSchema(input: {
  title: string;
  description: string;
  url: string;
}): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${input.url}#profile`,
    name: input.title,
    description: input.description,
    url: input.url,
    mainEntity: buildSiteReference(PERSON_ID),
    about: buildSiteReference(PERSON_ID),
    isPartOf: buildSiteReference(WEBSITE_ID),
  };
}

export function buildCollectionPageSchema(input: {
  title: string;
  description: string;
  url: string;
}): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${input.url}#collection`,
    name: input.title,
    description: input.description,
    url: input.url,
    isPartOf: buildSiteReference(WEBSITE_ID),
    about: buildSiteReference(PERSON_ID),
  };
}

export function buildItemListSchema<
  T extends { name: string; url: string; description?: string },
>(
  url: string,
  items: T[],
): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#items`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      description: item.description,
      url: item.url,
    })),
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url ? toAbsoluteUrl(item.url) : toAbsoluteUrl(item.path || "/"),
    })),
  };
}

export function buildBlogPostingSchema(input: {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedTime: string;
  updatedTime: string;
  tags?: string[];
  section?: string;
}): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: input.url,
    image: input.image,
    datePublished: input.publishedTime,
    dateModified: input.updatedTime,
    author: buildSiteReference(PERSON_ID),
    publisher: buildSiteReference(PERSON_ID),
    mainEntityOfPage: input.url,
    articleSection: input.section,
    keywords: input.tags,
    inLanguage: SITE.locale,
    isPartOf: buildSiteReference(WEBSITE_ID),
  };
}

export function buildFaqSchema(
  items: Array<{ question: string; answer: string }> = [],
): SeoSchema | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildSoftwareSourceCodeSchema(input: {
  title: string;
  description: string;
  url: string;
  repo?: string;
  demo?: string;
  stack?: string[];
  publishedTime?: string;
  updatedTime?: string;
}): SeoSchema {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: input.title,
    description: input.description,
    url: input.url,
    codeRepository: input.repo,
    sameAs: [input.repo, input.demo].filter(Boolean),
    author: buildSiteReference(PERSON_ID),
    creator: buildSiteReference(PERSON_ID),
    datePublished: input.publishedTime,
    dateModified: input.updatedTime,
    keywords: input.stack,
    programmingLanguage: input.stack,
    isPartOf: buildSiteReference(WEBSITE_ID),
  };
}
