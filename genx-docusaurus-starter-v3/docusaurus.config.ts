import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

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

  themeConfig: {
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
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'React ⚛️ Book',
        },
        {
          type: 'docSidebar',
          sidebarId: 'springSidebar',
          position: 'left',
          label: 'Spring🌱🧩 Book',
        },
        {
          type: 'docSidebar',
          sidebarId: 'springCNSidebar',
          position: 'left',
          label: 'Spring🌱🥷 Book',
        },
        {
          type: 'docSidebar',
          sidebarId: 'javaCNSidebar',
          position: 'left',
          label: 'Java ♨️ Q&A Book',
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
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'bash', 'json', 'sql', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
