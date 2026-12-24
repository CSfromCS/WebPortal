// Builds /llms.txt, a plain-text summary of the site for AI tools (see llmstxt.org).
// It is written once, when the site is built, from the same facts as the pages.
// The get_christian_profile tool returns this too, followed by the text of every page.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { credentials, profile, projects } from "../data/facts";
import { redirects } from "../data/redirects";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  const text = `# ${profile.name}

> ${profile.summary} ${profile.workRights}

Based in ${profile.location}. Email: ${profile.email}

Skills:

${list([
  `Languages: ${profile.skills.languages}`,
  `Cloud, data and AI: ${profile.skills.cloudDataAndAI}`,
  ...credentials.hardware.map((item) => `Hardware and networking: ${item}`),
])}

Work and projects:

${list(projects.map((p) => `${p.title} (${p.role}, ${p.period}): ${p.description}`))}

Education and certifications:

${list(credentials.education.map((item) => (typeof item === "string" ? item : item.text)))}

Awards and highlights:

${list(credentials.notable)}

## Pages

${list([
  `[Resume](${redirects.resume}): the full resume as a PDF`,
  `[Projects](${url("/projects")}): each project in more detail`,
  `[About](${url("/about")}): background, credentials and community work`,
  `[Now](${url("/now")}): what Christian is focused on at the moment`,
  ...posts.map((post) => `[${post.data.title}](${url(`/blog/${post.id}`)}): ${post.data.description}`),
])}

## Profiles

${list([`[LinkedIn](${redirects.linkedin})`, `[GitHub](${redirects.github})`])}
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
