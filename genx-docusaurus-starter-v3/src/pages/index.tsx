import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const reactCardBgUrl = useBaseUrl('/img/GreenLeaves.jpg');

  return (
    <Layout title="Gen-X Docs Hub" description="React and Spring Microservice book collection">
      <main className={styles.pageWrapper}>
        <div className={styles.cardGrid}>
          <article
            className={styles.card}
            style={{ backgroundImage: `url(${reactCardBgUrl})` }}
          >
            <div className={styles.cardOverlay}>
              <span className={styles.cardTag}>Documentation</span>
              <h1 className={styles.cardTitle}>React ⚛️ Book</h1>
              <p className={styles.cardText}>
                A practical guide to building modern, fast, and maintainable user
                interfaces with React.
              </p>
              <Link className={styles.cardButton} to="/react/section1/welcome/01-welcome-welcome-welcome">
                Start Reading &rarr;
              </Link>
            </div>
          </article>

          <article className={`${styles.card}`} style={{ backgroundImage: `url(${reactCardBgUrl})` }}>
            <div className={styles.cardOverlay}>
              <span className={styles.cardTag}>Documentation</span>
              <h1 className={styles.cardTitle}>Spring🌱🧩 Book</h1>
              <p className={styles.cardText}>
                A practical guide to designing, building, and operating Spring
                Boot microservices.
              </p>
              <Link className={styles.cardButton} to="/spring-microservice/section1/13-basics-of-api">
                Start Reading &rarr;
              </Link>
            </div>
          </article>
        </div>
      </main>
    </Layout>
  );
}