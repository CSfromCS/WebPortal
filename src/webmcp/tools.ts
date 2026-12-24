// The two tools an AI assistant can use on this site.
// Both only read text that is already public here or on the resume.
import { profile, resume } from "../data/facts";

const url = (path: string) => new URL(path, location.origin).href;

const getResume: WebMCPTool = {
  name: "get_resume",
  title: "Get Christian's resume",
  description:
    "Get Christian Sarabia's resume in detail: summary, work rights in Australia, every role and project with its points, education, certifications, community work, skills, contact links and the link to the PDF. Use it to check whether he fits a role or how to reach him. For the stories behind it, use get_christian_profile.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  execute() {
    const { name, location, summary, workRights, skills, email } = profile;
    return {
      name,
      location,
      contact: { email, website: url("/"), linkedin: url("/linkedin"), github: url("/github") },
      resumePdf: url("/resume"),
      summary,
      workRights,
      ...resume,
      skills,
    };
  },
};

const getChristianProfile: WebMCPTool = {
  name: "get_christian_profile",
  title: "Read Christian's whole website",
  description:
    "Get the text of Christian Sarabia's whole website in one call, so there is no need to open other pages: home, about, projects, now and blog posts. Use it for his story, motivations, interests, current focus and the detail behind his projects. For only his resume, use get_resume.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  async execute() {
    // site-text.mjs writes this file when the site is built. It is only downloaded here.
    const response = await fetch("/llms-full.txt");
    if (!response.ok) {
      throw new Error(`Couldn't load the site's text (${response.status}). Use get_resume instead.`);
    }
    return response.text();
  },
};

export const tools = [getResume, getChristianProfile];
