const fs = require('fs');
const path = require('path');

function normalizePathname(pathname) {
  if (!pathname) {
    return '/';
  }
  let decoded = pathname;
  try {
    decoded = decodeURI(pathname);
  } catch {
    decoded = pathname;
  }
  const stripped = decoded.replace(/\/+$/, '');
  return stripped || '/';
}

function stripCodeAndFrontmatter(markdown) {
  let text = markdown.replace(/^---[\s\S]*?\r?\n---\r?\n?/, '');
  text = text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
  text = text.replace(/`[^`\n]+`/g, '');
  return text;
}

function resolveImageUrl(rawSrc, baseUrl) {
  if (!rawSrc) {
    return '';
  }
  if (
    rawSrc.startsWith('http://') ||
    rawSrc.startsWith('https://') ||
    rawSrc.startsWith('data:') ||
    rawSrc.startsWith('//')
  ) {
    return rawSrc;
  }
  if (rawSrc.startsWith('/')) {
    const prefix = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    if (prefix && rawSrc.startsWith(`${prefix}/`)) {
      return rawSrc;
    }
    return `${prefix}${rawSrc}`;
  }
  return rawSrc;
}

function extractImagesFromMarkdown(markdown, baseUrl) {
  const cleaned = stripCodeAndFrontmatter(markdown);
  const images = [];
  const pattern =
    /!\[([^\]]*)\]\((?:<([^>]+)>|([^)\s]+))(?:\s+(?:"[^"]*"|'[^']*'))?\)|<img\b[^>]*>/gi;

  let match;
  while ((match = pattern.exec(cleaned)) !== null) {
    if (match[0].startsWith('![')) {
      const alt = (match[1] || '').trim();
      const rawSrc = (match[2] || match[3] || '').trim();
      const src = resolveImageUrl(rawSrc, baseUrl);
      if (src) {
        images.push({src, alt});
      }
    } else {
      const tag = match[0];
      const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i);
      if (srcMatch) {
        const rawSrc = (srcMatch[1] || srcMatch[2] || '').trim();
        const altMatch = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
        const alt = (altMatch?.[1] ?? altMatch?.[2] ?? '').trim();
        const src = resolveImageUrl(rawSrc, baseUrl);
        if (src) {
          images.push({src, alt});
        }
      }
    }
  }

  return images;
}

function collectDocIdsFromSidebarItem(item, out, seen) {
  if (!item || typeof item !== 'object') {
    return;
  }
  if ((item.type === 'doc' || item.type === 'ref') && item.id) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      out.push(item.id);
    }
    return;
  }
  if (item.type === 'category') {
    if (item.link?.type === 'doc' && item.link.id && !seen.has(item.link.id)) {
      seen.add(item.link.id);
      out.push(item.link.id);
    }
    if (Array.isArray(item.items)) {
      for (const child of item.items) {
        collectDocIdsFromSidebarItem(child, out, seen);
      }
    }
  }
}

/** @type {import('@docusaurus/types').PluginModule} */
module.exports = function sectionImagesPlugin(context) {
  const {siteDir, siteConfig} = context;
  const baseUrl = siteConfig?.baseUrl || '/';

  return {
    name: 'section-images-plugin',

    getPathsToWatch() {
      return [path.join(siteDir, 'docs/**/*.{md,mdx}')];
    },

    async allContentLoaded({allContent, actions}) {
      const docsPluginData = allContent['docusaurus-plugin-content-docs'];
      const defaultDocsInstance = docsPluginData?.default;
      const loadedVersions = defaultDocsInstance?.loadedVersions || [];

      const sections = {};
      const permalinkToSection = {};
      const docImagesCache = new Map();

      function getDocImages(doc) {
        if (docImagesCache.has(doc.id)) {
          return docImagesCache.get(doc.id);
        }
        let images = [];
        if (typeof doc.source === 'string') {
          const filePath = doc.source.startsWith('@site/')
            ? path.join(siteDir, doc.source.slice('@site/'.length))
            : doc.source;
          if (fs.existsSync(filePath)) {
            const raw = fs.readFileSync(filePath, 'utf8');
            images = extractImagesFromMarkdown(raw, baseUrl);
          }
        }
        docImagesCache.set(doc.id, images);
        return images;
      }

      let sectionCounter = 0;

      for (const version of loadedVersions) {
        const docsById = new Map();
        for (const doc of version.docs || []) {
          docsById.set(doc.id, doc);
        }

        const sidebars = version.sidebars || {};
        for (const [sidebarName, items] of Object.entries(sidebars)) {
          if (!Array.isArray(items)) {
            continue;
          }
          for (const topItem of items) {
            const docIds = [];
            const seen = new Set();
            collectDocIdsFromSidebarItem(topItem, docIds, seen);
            if (docIds.length === 0) {
              continue;
            }

            const sectionId = `${sidebarName}:${sectionCounter++}`;
            const sectionLabel =
              topItem.type === 'category' && topItem.label
                ? topItem.label
                : docsById.get(docIds[0])?.title || '';

            const sectionImages = [];
            for (const docId of docIds) {
              const doc = docsById.get(docId);
              if (!doc) {
                continue;
              }
              const normPermalink = normalizePathname(doc.permalink);
              permalinkToSection[normPermalink] = sectionId;

              const docImgs = getDocImages(doc);
              for (const img of docImgs) {
                sectionImages.push({
                  src: img.src,
                  alt: img.alt,
                  pageTitle: doc.title || '',
                  pagePermalink: normPermalink,
                });
              }
            }

            if (sectionImages.length > 0) {
              sections[sectionId] = {
                sectionLabel,
                images: sectionImages,
              };
            }
          }
        }
      }

      actions.setGlobalData({
        sections,
        permalinkToSection,
      });
    },
  };
};
