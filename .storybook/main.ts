import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
    stories: ["../components/**/*.story.tsx"],
    addons: ["@storybook/addon-themes"],
    framework: "@storybook/nextjs-vite",
    async viteFinal(viteConfig) {
        const raw = process.env.STORYBOOK_BASE_PATH;
        if (raw) {
            const base = raw.endsWith("/") ? raw : `${raw}/`;
            viteConfig.base = base;
        }
        return viteConfig;
    },
};

export default config;
