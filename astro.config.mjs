import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  output: "static",
  site: "https://simhub-carrier-rules.pages.dev",
  integrations: [
    tailwind({
      applyBaseStyles: false
    })
  ]
});
