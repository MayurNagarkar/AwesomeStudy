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
        <iframe
          className="genx-studio-frame"
          src={genxAppUrl}
          title="Gen-X MD Generator"
        />
      </main>
    </Layout>
  );
}
