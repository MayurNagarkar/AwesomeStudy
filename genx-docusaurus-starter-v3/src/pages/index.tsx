import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const cardBgUrl = useBaseUrl('/img/GreenLeaves.jpg');

  return (
    <Layout title="Gen-X Docs Hub" description="React, Spring, and Java book collection">
      <main className={styles.pageWrapper}>
        <div className={styles.cardGrid}>
          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/html/01-fundamentals/index"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>HTML 📝</span>
            </span>
          </Link>
          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/css/01-how-css-works/index"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>CSS 🎨</span>
            </span>
          </Link>
          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/javascript/01-fundamentals/index"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>JavaScript 💻</span>
            </span>
          </Link>
          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/react/section1/welcome/01-welcome-welcome-welcome"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>React ⚛️</span>
            </span>
          </Link>

          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/spring-microservice/section1/13-basics-of-api"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>Spring🌱🧩</span>
            </span>
          </Link>

          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/spring-codingninja/section1/00-index"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>Spring🌱🥷</span>
            </span>
          </Link>

          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/java-codingninja/java/java_interview_qa_simple/01-java-dsa-interview-q-a-table-of-contents"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>Java ♨️ Q&A</span>
            </span>
          </Link>

          <Link
            className={styles.card}
            style={{ backgroundImage: `url(${cardBgUrl})` }}
            to="/dsa/01-queue/01-queue-introduction"
          >
            <span className={styles.cardOverlay}>
              <span className={styles.cardTitle}>DSA 📊</span>
            </span>
          </Link>
        </div>
      </main>
    </Layout>
  );
}