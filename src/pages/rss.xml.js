import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "@/siteConfig";

export async function GET(context) {
  const notes = (await getCollection("notes")).sort(
    (a, b) => b.data.publicationDate.valueOf() - a.data.publicationDate.valueOf(),
  );

  return rss({
    title: `${SITE.title} — Writing`,
    description:
      "Writing from Suryansh Chauhan on DeFi infrastructure, agentic systems, mechanism design, and blockchain data engineering.",
    site: context.site,
    customData: `<language>${SITE.locale}</language>`,
    items: notes.map((post) => ({
      title: post.data.title,
      description: post.data.summary ?? post.data.description,
      pubDate: post.data.publicationDate,
      link: `/writing/${post.id}/`,
      categories: post.data.tags ?? [],
    })),
  });
}
