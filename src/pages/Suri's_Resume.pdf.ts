import { SITE } from "@/siteConfig";

export const prerender = true;

// Place the actual PDF at this public path when you're ready.
const RESUME_PDF_PATH = "/Suri_Resume.pdf";
const resumePathname = "/Suri%27s_Resume.pdf";

const canonicalUrl = new URL(resumePathname, SITE.href);
const ogImageUrl = new URL("/og/resume.png/", SITE.href);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Suri — Resume</title>
    <meta name="description" content="Suryansh Chauhan's resume." />
    <meta http-equiv="refresh" content="0; url=${RESUME_PDF_PATH}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:title" content="Suri — Resume" />
    <meta property="og:description" content="Suryansh Chauhan's resume." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${ogImageUrl}" />
    <meta property="og:image:alt" content="Suri — Resume" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Suri — Resume" />
    <meta name="twitter:description" content="Suryansh Chauhan's resume." />
    <meta name="twitter:image" content="${ogImageUrl}" />
  </head>
  <body style="font-family: Newsreader, serif; padding: 2rem;">
    <p>
      Redirecting to resume… If it doesn't open, use
      <a href="${RESUME_PDF_PATH}">this link</a>.
    </p>
  </body>
</html>`;

export function GET() {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
