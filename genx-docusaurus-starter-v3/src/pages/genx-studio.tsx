import React, { useState } from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function GenXStudioPage(): JSX.Element {
  const genxAppUrl = useBaseUrl('/genx/Gen-X-v4-Docusaurus-v24.html');
  const [statusMsg, setStatusMsg] = useState<string>(
    'Ready. Export a ZIP from Gen-X below, then run npm run genx:merge <path-to-zip>.'
  );
  const [mergeCmd, setMergeCmd] = useState<string>('npm run genx:merge -- ./react-docusaurus.zip');
  const [zipFileInput, setZipFileInput] = useState<string>('');

  const handleCopyMergeCommand = async () => {
    const cmd = zipFileInput.trim()
      ? `npm run genx:merge -- "${zipFileInput.trim()}"`
      : mergeCmd;
    try {
      await navigator.clipboard.writeText(cmd);
      setStatusMsg(`Copied merge command: ${cmd}`);
    } catch {
      setStatusMsg(`Run in terminal: ${cmd}`);
    }
  };

  return (
    <Layout title="Gen-X Studio" description="Embedded Gen-X MD Generator & Merge Helper">
      <main className="container margin-vert--md">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            border: '1px solid var(--ifm-color-emphasis-300)',
            borderRadius: '10px',
            marginBottom: '14px',
            background: 'var(--ifm-background-surface-color)',
          }}
        >
          <div>
            <strong>Gen-X Studio &amp; Direct ZIP Merger</strong>
            <div style={{ fontSize: '0.85rem', opacity: 0.85 }}>{statusMsg}</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              value={zipFileInput}
              onChange={(e) => {
                setZipFileInput(e.target.value);
                setMergeCmd(
                  e.target.value.trim()
                    ? `npm run genx:merge -- "${e.target.value.trim()}"`
                    : 'npm run genx:merge -- ./react-docusaurus.zip'
                );
              }}
              placeholder="e.g. ~/Downloads/react-docusaurus.zip"
              style={{
                padding: '7px 10px',
                borderRadius: '6px',
                border: '1px solid var(--ifm-color-emphasis-300)',
                minWidth: '240px',
              }}
            />
            <button
              type="button"
              className="button button--primary button--sm"
              onClick={handleCopyMergeCommand}
            >
              📋 Copy Merge Command
            </button>
            <a
              className="button button--secondary button--sm"
              href={genxAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Fullscreen ↗
            </a>
          </div>
        </div>

        <iframe
          className="genx-studio-frame"
          src={genxAppUrl}
          title="Gen-X MD Generator"
        />
      </main>
    </Layout>
  );
}
