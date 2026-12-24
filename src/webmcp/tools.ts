// The two tools an AI assistant can use on this site.
// Both only read text that is already public here or on the resume.
import { credentials, profile, projects, type Project } from "../data/facts";

const MAX_RESULTS = 3;

const url = (path: string) => new URL(path, location.origin).href;

const getResume: WebMCPTool = {
  name: "get_resume",
  title: "Get Christian's resume",
  description:
    "Get a summary of Christian Sarabia's resume: current role, past work, skills, education, awards, work rights in Australia, contact links and the link to the full resume PDF. Use it to answer whether he fits a role or how to reach him.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  execute() {
    const { name, location, summary, workRights, skills, email } = profile;
    return {
      name,
      location,
      summary,
      workRights,
      experience: projects
        .filter(({ id }) => id === "azure" || id === "citi")
        .map(({ title, role, period, description }) => ({ title, role, period, description })),
      skills: { ...skills, hardwareAndNetworking: credentials.hardware },
      education: credentials.education.map((item) => (typeof item === "string" ? item : item.text)),
      notable: credentials.notable,
      contact: { email, linkedin: url("/linkedin"), github: url("/github") },
      fullResume: url("/resume"),
    };
  },
};

// "C#, Python" becomes ["c#", "python"]
const toWords = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}#+]+/gu) ?? [];

// How many of the search words does this project mention?
// "pred" also finds "prediction", but "ai" does not find "daily".
function score(project: Project, searchWords: string[]) {
  const { title, role, description, highlights, tags } = project;
  const projectWords = toWords([title, role, description, ...highlights, ...tags].join(" "));
  return searchWords.filter((word) => projectWords.some((w) => w.startsWith(word))).length;
}

const searchProjects: WebMCPTool = {
  name: "search_projects",
  title: "Search Christian's projects",
  description:
    "Search Christian Sarabia's projects and work by keyword, such as a skill, tool, company or topic. Returns the best matches with details, plus the title of every project on the site.",
  inputSchema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "One to three keywords, such as 'machine learning', 'C#' or 'hackathon'.",
      },
    },
    required: ["query"],
  },
  annotations: { readOnlyHint: true },
  execute({ query }) {
    const searchWords = toWords(typeof query === "string" ? query : "");
    const matches = projects
      .map((project) => ({ project, score: score(project, searchWords) }))
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score);

    return {
      totalMatches: matches.length,
      matches: matches.slice(0, MAX_RESULTS).map(({ project: { id, ...details } }) => details),
      allProjects: projects.map(({ title }) => title),
      page: url("/projects"),
      ...(matches.length === 0 && {
        hint: "Nothing matched. Try one broader keyword, or a word from allProjects.",
      }),
    };
  },
};

export const tools = [getResume, searchProjects];
