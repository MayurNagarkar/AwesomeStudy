import React, { useState } from 'react';
import Layout from '@theme/Layout';
import JSZip from 'jszip';

interface StagedFile {
  path: string;
  size: number;
  kind: 'doc' | 'category' | 'image' | 'pdf' | 'other';
  selected: boolean;
  conflict: 'new' | 'replace' | 'skip-category';
  contentText?: string;
  base64Data?: string;
}

const SAFE_PREFIXES = ['docs/', 'static/img/', 'static/pdf/'];

function classifyPath(relPath: string): StagedFile['kind'] {
  if (relPath.endsWith('/_category_.json') || relPath === '_category_.json') return 'category';
  if (relPath.startsWith('docs/')) return 'doc';
  if (relPath.startsWith('static/img/')) return 'image';
  if (relPath.startsWith('static/pdf/')) return 'pdf';
  return 'other';
}

function buildUniqueManifestFileName(zipName: string, previousName: string): string {
  const now = new Date();
  const pad2 = (n: number) => String(n).padStart(2, '0');
  const stamp = [
    now.getFullYear(),
    pad2(now.getMonth() + 1),
    pad2(now.getDate()),
    '-',
    pad2(now.getHours()),
    pad2(now.getMinutes()),
    pad2(now.getSeconds()),
  ].join('');

  const zipStem = zipName
    .replace(/\.zip$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  const prefix = zipStem ? `genx-merge-manifest-${zipStem}` : 'genx-merge-manifest';
  let candidate = `${prefix}-${stamp}.json`;

  if (candidate === previousName) {
    const ms = String(now.getMilliseconds()).padStart(3, '0');
    candidate = `${prefix}-${stamp}-${ms}.json`;
  }
  if (candidate === previousName) {
    const rand = Math.random().toString(36).slice(2, 6);
    candidate = `${prefix}-${stamp}-${rand}.json`;
  }
  return candidate;
}

export default function GenXMergePage(): JSX.Element {
  const [zipName, setZipName] = useState<string>('');
  const [files, setFiles] = useState<StagedFile[]>([]);
  const [status, setStatus] = useState<string>('Upload a Gen-X Docusaurus ZIP to inspect all files before merging.');
  const [overwriteCategories, setOverwriteCategories] = useState<boolean>(false);
  const [lastManifestFileName, setLastManifestFileName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleZipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError('');
    if (!file) return;
    setZipName(file.name);
    setLastManifestFileName('');
    setStatus(`Inspecting ${file.name}...`);

    try {
      const zip = await JSZip.loadAsync(file);
      const entries = Object.values(zip.files).filter((zf) => !zf.dir);
      const staged: StagedFile[] = [];

      for (const zf of entries) {
        const cleanPath = zf.name.replace(/^\/+/, '');
        if (cleanPath.includes('..')) {
          setError(`Blocked unsafe path in ZIP: ${cleanPath}`);
          continue;
        }
        const isSafe = SAFE_PREFIXES.some((p) => cleanPath.startsWith(p));
        if (!isSafe) {
          setError(`Skipped out-of-scope entry: ${cleanPath} (only docs/, static/img/, static/pdf/ are allowed)`);
          continue;
        }

        const kind = classifyPath(cleanPath);
        const isText = cleanPath.endsWith('.md') || cleanPath.endsWith('.mdx') || cleanPath.endsWith('.json');
        let contentText: string | undefined;
        let base64Data: string | undefined;

        if (isText) {
          contentText = await zf.async('string');
        } else {
          base64Data = await zf.async('base64');
        }

        const isCategory = kind === 'category';
        staged.push({
          path: cleanPath,
          size: contentText ? new Blob([contentText]).size : Math.round((base64Data?.length || 0) * 0.75),
          kind,
          selected: isCategory ? overwriteCategories : true,
          conflict: isCategory ? 'skip-category' : 'replace',
          contentText,
          base64Data,
        });
      }

      staged.sort((a, b) => a.path.localeCompare(b.path));
      setFiles(staged);
      setStatus(`Loaded ${staged.length} safe file(s) from ${file.name}. Existing project pages are NOT touched until you click Merge.`);
    } catch (err: any) {
      setError(`Failed to read ZIP: ${err?.message || 'Unknown error'}`);
      setStatus('Upload failed.');
    }
  };

  const toggleFile = (idx: number) => {
    setFiles((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, selected: !item.selected } : item))
    );
  };

  const toggleAll = (checked: boolean) => {
    setFiles((prev) =>
      prev.map((item) => ({
        ...item,
        selected: item.kind === 'category' && !overwriteCategories ? false : checked,
      }))
    );
  };

  const handleToggleCategoryPolicy = (checked: boolean) => {
    setOverwriteCategories(checked);
    setFiles((prev) =>
      prev.map((item) =>
        item.kind === 'category'
          ? { ...item, selected: checked, conflict: checked ? 'replace' : 'skip-category' }
          : item
      )
    );
  };

  const selectedFiles = files.filter((f) => f.selected);

  const handleDownloadMergeManifest = () => {
    setError('');
    if (!selectedFiles.length) {
      setError('Select at least one file to generate a merge manifest.');
      return;
    }
    const fileName = buildUniqueManifestFileName(zipName, lastManifestFileName);
    const manifest = {
      sourceZip: zipName || 'genx-export.zip',
      createdAt: new Date().toISOString(),
      preserveExistingUnlistedFiles: true,
      overwriteCategories,
      files: selectedFiles.map((f) => ({
        path: f.path,
        kind: f.kind,
        encoding: f.contentText !== undefined ? 'utf8' : 'base64',
        content: f.contentText !== undefined ? f.contentText : f.base64Data,
      })),
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setLastManifestFileName(fileName);
    setStatus(
      `Downloaded ${fileName} (${selectedFiles.length} file(s)). Run: npm run genx:merge:manifest -- ~/Downloads/${fileName}`
    );
  };

  const handleCopyManifestCommand = async () => {
    if (!lastManifestFileName && files.length > 0) {
      setError('Click "Merge (Download Manifest)" first to download a manifest and update the CLI command.');
      return;
    }
    setError('');
    const fileName = lastManifestFileName || 'genx-merge-manifest.json';
    const cmd = `npm run genx:merge:manifest -- ~/Downloads/${fileName}`;
    try {
      await navigator.clipboard.writeText(cmd);
      setStatus(`Copied command: ${cmd}`);
    } catch {
      setStatus(`Run: ${cmd}`);
    }
  };

  return (
    <Layout title="Gen-X ZIP Merger" description="Inspect and selectively merge Gen-X Docusaurus ZIP exports">
      <main className="container margin-vert--lg">
        <h1>Gen-X ZIP Merger (Safe Selective Merge)</h1>
        <p>
          Upload a Gen-X export ZIP to preview every file first. Existing pages in your project are{' '}
          <strong>never deleted or wiped</strong>; only the files you keep checked are merged or replaced.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            padding: '16px',
            border: '1px solid var(--ifm-color-emphasis-300)',
            borderRadius: '10px',
            background: 'var(--ifm-background-surface-color)',
            marginBottom: '16px',
          }}
        >
          <input type="file" accept=".zip,application/zip" onChange={handleZipUpload} />
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', margin: 0 }}>
            <input
              type="checkbox"
              checked={overwriteCategories}
              onChange={(e) => handleToggleCategoryPolicy(e.target.checked)}
            />
            Also replace <code>_category_.json</code> sidebar labels/positions
          </label>
        </div>

        {error && (
          <div className="alert alert--warning margin-bottom--md" role="alert">
            {error}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div>
            <strong>Status:</strong> {status} ({selectedFiles.length} / {files.length} selected)
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="button button--secondary button--sm" onClick={() => toggleAll(true)}>
              Select All
            </button>
            <button type="button" className="button button--secondary button--sm" onClick={() => toggleAll(false)}>
              Unselect All
            </button>
            <button type="button" className="button button--primary button--sm" onClick={handleDownloadMergeManifest}>
              📦 Merge (Download Manifest)
            </button>
            <button type="button" className="button button--secondary button--sm" onClick={handleCopyManifestCommand}>
              📋 Copy Merge CLI
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid var(--ifm-color-emphasis-300)' }}>Merge</th>
                <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid var(--ifm-color-emphasis-300)' }}>Target Path</th>
                <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid var(--ifm-color-emphasis-300)' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid var(--ifm-color-emphasis-300)' }}>Action</th>
                <th style={{ textAlign: 'right', padding: '8px', borderBottom: '2px solid var(--ifm-color-emphasis-300)' }}>Size</th>
              </tr>
            </thead>
            <tbody>
              {files.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '16px', textAlign: 'center', opacity: 0.7 }}>
                    No ZIP loaded yet.
                  </td>
                </tr>
              ) : (
                files.map((f, idx) => (
                  <tr key={f.path}>
                    <td style={{ padding: '8px', borderBottom: '1px solid var(--ifm-color-emphasis-200)' }}>
                      <input type="checkbox" checked={f.selected} onChange={() => toggleFile(idx)} />
                    </td>
                    <td style={{ padding: '8px', borderBottom: '1px solid var(--ifm-color-emphasis-200)', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                      {f.path}
                    </td>
                    <td style={{ padding: '8px', borderBottom: '1px solid var(--ifm-color-emphasis-200)' }}>{f.kind}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid var(--ifm-color-emphasis-200)' }}>
                      {f.selected ? (f.kind === 'category' ? 'replace (_category_.json)' : 'merge / replace') : 'skip (keep existing)'}
                    </td>
                    <td style={{ padding: '8px', borderBottom: '1px solid var(--ifm-color-emphasis-200)', textAlign: 'right' }}>
                      {Math.max(1, Math.round(f.size / 1024))} KB
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </Layout>
  );
}
