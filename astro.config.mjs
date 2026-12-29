// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";

export default defineConfig({
    site: "https://claration.dev",
    image: { service: passthroughImageService() },
});
