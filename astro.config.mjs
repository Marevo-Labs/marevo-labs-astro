// @ts-check
import { defineConfig } from "astro/config"

import react from "@astrojs/react"
import netlify from "@astrojs/netlify"
import partytown from "@astrojs/partytown"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import icon from "astro-icon"

// https://astro.build/config
export default defineConfig({
  site: "https://marevo-labs.dev",
  integrations: [
    react(),
    sitemap(),
    // GTM runs on the main thread (see googleTagManagerHead.astro), so don't
    // forward dataLayer.push to the Partytown worker: that would hijack every
    // push and GTM would never see custom events like cta_click.
    partytown(),
    icon(),
  ],
  adapter: netlify(),
  vite: {
    plugins: [tailwindcss()],
  },
})
