// The one tool an AI assistant can use on this site.
// It returns everything in a single call, so the assistant never has to open other pages.
const getChristianProfile: WebMCPTool = {
  name: "get_christian_profile",
  title: "Get everything about Christian",
  description:
    "Get everything on Christian Sarabia's website in one call, so there is no need to open other pages. Starts with his resume facts (summary, work rights in Australia, skills, experience, education, awards, contact and resume links), then the text of every page. Use it for any question about his background, work, projects or interests, whether he fits a role, or how to reach him.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  async execute() {
    // site-text.mjs writes this file when the site is built. It is only downloaded here.
    const response = await fetch("/llms-full.txt");
    if (!response.ok) {
      throw new Error(`Couldn't load the profile (${response.status}). Read the About page instead.`);
    }
    return response.text();
  },
};

export const tools = [getChristianProfile];
