"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var prism_react_renderer_1 = require("prism-react-renderer");
var config = {
    title: 'Gen-X Docs Hub',
    tagline: 'React ⚛️ Book & Gen-X MD Generator Workspace',
    favicon: 'img/favicon.svg',
    url: 'http://localhost:3000',
    baseUrl: '/',
    organizationName: 'genx-docs',
    projectName: 'genx-react-docusaurus',
    onBrokenLinks: 'throw',
    onBrokenMarkdownLinks: 'warn',
    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },
    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                    routeBasePath: '/',
                    showLastUpdateTime: false,
                },
                blog: false,
                theme: {
                    customCss: './src/css/custom.css',
                },
            },
        ],
    ],
    themeConfig: {
        navbar: {
            title: 'Gen-X Docs',
            logo: {
                alt: 'Gen-X Logo',
                src: 'img/favicon.svg',
            },
            items: [
                {
                    type: 'docSidebar',
                    sidebarId: 'tutorialSidebar',
                    position: 'left',
                    label: 'React ⚛️ Book',
                },
                {
                    to: '/genx-studio',
                    label: 'Gen-X Studio',
                    position: 'right',
                },
                {
                    to: '/genx-merge',
                    label: 'ZIP Merger',
                    position: 'right',
                },
            ],
        },
        prism: {
            theme: prism_react_renderer_1.themes.github,
            darkTheme: prism_react_renderer_1.themes.dracula,
            additionalLanguages: ['java', 'bash', 'json', 'sql', 'yaml'],
        },
    },
};
exports.default = config;
