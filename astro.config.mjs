// @ts-check
import node from "@astrojs/node";
import { defineConfig, passthroughImageService } from "astro/config";

// https://astro.build/config
export default defineConfig({
    image: { service: passthroughImageService() },
    adapter: node({ mode: "standalone" }),
});
