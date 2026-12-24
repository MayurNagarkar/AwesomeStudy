import React, { type ReactNode } from 'react';
import Paginator from '@theme-original/DocItem/Paginator';
import type PaginatorType from '@theme/DocItem/Paginator';
import type { WrapperProps } from '@docusaurus/types';
import Link from '@docusaurus/Link';
import {
  useDocsSidebar,
  useDoc,
} from '@docusaurus/plugin-content-docs/client';
import type {
  PropSidebarItem,
  PropSidebarItemCategory,
  PropSidebarItemLink,
} from '@docusaurus/plugin-content-docs';

type Props = WrapperProps<typeof PaginatorType>;

/**
 * Recursively finds the sidebar category that contains the current doc.
 */
function findCurrentCategory(
  items: readonly PropSidebarItem[],
  currentPermalink: string
): PropSidebarItemCategory | null {
  for (const item of items) {
    if (item.type === 'category') {
      const isDirectChild =
        item.href === currentPermalink ||
        item.items.some(
          (child): child is PropSidebarItemLink =>
            child.type === 'link' && child.href === currentPermalink
        );

      if (isDirectChild) {
        return item;
      }

      const nestedMatch = findCurrentCategory(item.items, currentPermalink);
      if (nestedMatch) {
        return nestedMatch;
      }
    }
  }
  return null;
}

export default function PaginatorWrapper(props: Props): ReactNode {
  const sidebar = useDocsSidebar();
  const { metadata } = useDoc();

  const currentCategory = sidebar
    ? findCurrentCategory(sidebar.items, metadata.permalink)
    : null;

  const lectures: PropSidebarItemLink[] = currentCategory
    ? currentCategory.items.filter(
        (item): item is PropSidebarItemLink => item.type === 'link'
      )
    : [];

  return (
    <>
      <Paginator {...props} />

      {lectures.length > 0 && currentCategory && (
        <section className="margin-top--lg padding--md card">
          <h3 className="margin-bottom--sm">
            More in {currentCategory.label}
          </h3>
          <ul style={{ listStyle: 'none', paddingLeft: 0, marginBottom: 0 }}>
            {lectures.map((lecture, idx) => {
              const isCurrent = lecture.href === metadata.permalink;
              return (
                <li key={lecture.href || idx} className="margin-bottom--xs">
                  <Link
                    to={lecture.href}
                    style={{
                      fontWeight: isCurrent ? 'bold' : 'normal',
                      textDecoration: isCurrent ? 'underline' : 'none',
                    }}
                  >
                    {idx + 1}. {lecture.label} {isCurrent && '(Current)'}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}