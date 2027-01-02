import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import vsCodeLightModern from './src/theme/prism/vsCodeLightModern';

const config: Config = {
  title: 'Gen-X Docs Hub',
  tagline: 'React ⚛️, Spring🌱🧩, Spring🌱🥷, Java ♨️ Books & Gen-X Workspace',
  favicon: 'img/favicon.png',

  url: 'https://MayurNagarkar.github.io',
  baseUrl: process.env.DEPLOY === 'true' ? '/AwesomeStudy/' : '/',

  organizationName: 'MayurNagarkar',
  projectName: 'AwesomeStudy',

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
      } satisfies Preset.Options,
    ],
  ],

  plugins: ['./plugins/section-images-plugin.js'],

  themeConfig: {
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Gen-X Docs',
      logo: {
        alt: 'Gen-X Logo',
        src: 'img/favicon.png',
      },
      items: [
        {
          type: 'dropdown',
          label: 'Books 📚',
          position: 'left',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'htmlSidebar',
              label: 'HTML 📝',
            },
            {
              type: 'docSidebar',
              sidebarId: 'cssSidebar',
              label: 'CSS 🎨',
            },
            {
              type: 'docSidebar',
              sidebarId: 'jsSidebar',
              label: 'JavaScript 💻',
            },
            {
              type: 'docSidebar',
              sidebarId: 'tutorialSidebar',
              label: 'React ⚛️',
            },
            {
              type: 'docSidebar',
              sidebarId: 'springSidebar',
              label: 'Spring🌱🧩',
            },
            {
              type: 'docSidebar',
              sidebarId: 'springCNSidebar',
              label: 'Spring🌱🥷',
            },
            {
              type: 'docSidebar',
              sidebarId: 'javaCNSidebar',
              label: 'Java ♨️ Q&A',
            },
            {
              type: 'docSidebar',
              sidebarId: 'dsaSidebar',
              label: 'DSA 📊',
            }
          ],
        },
        {
          type: 'custom-globalImageControls',
          position: 'right',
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
      ]
    },
    prism: {
      theme: vsCodeLightModern,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'bash', 'json', 'sql', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
