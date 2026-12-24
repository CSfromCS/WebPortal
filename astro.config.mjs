import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import siteText from "./src/webmcp/site-text.mjs";

export default defineConfig({
  site: "https://christiansarabia.com",
  output: "static",
  integrations: [mdx(), sitemap(), siteText()],
  vite: {
    plugins: [tailwindcss()],
  },
});
