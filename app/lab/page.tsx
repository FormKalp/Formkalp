'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import FormLabSection from '@/components/FormLabSection';

type LabTool = 'play' | 'studio' | 'contour' | 'katha';

const TOOLS: { id: LabTool; label: string; title: string }[] = [
  { id: 'play', label: '01 / STACK', title: 'STACK Arcade' },
  { id: 'studio', label: '02 / 3D Studio', title: '3D Design Studio' },
  { id: 'contour', label: '03 / Contour Survey', title: 'Contour Studio' },
  { id: 'katha', label: '04 / Katha Custom', title: 'Katha Custom Studio' },
];

function decodeBase64Utf8(value: string): string {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function LabWorkspaceInner() {
  const searchParams = useSearchParams();
  const rawTool = (searchParams.get('tool') || 'studio') as LabTool;
  const activeTool: LabTool = ['play', 'studio', 'contour', 'katha'].includes(rawTool) ? rawTool : 'studio';

  const [srcDoc, setSrcDoc] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(activeTool !== 'katha');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    setError('');

    if (activeTool === 'katha') {
      setLoading(false);
      setSrcDoc('');
      // Boot Katha runtime for standalone /lab?tool=katha
      const ensureScript = (src: string, id: string) =>
        new Promise<void>((resolve) => {
          const existing = document.getElementById(id) || document.querySelector(`script[src="${src}"]`);
          if (existing) {
            resolve();
            return;
          }
          const s = document.createElement('script');
          s.id = id;
          s.src = src;
          s.onload = () => resolve();
          s.onerror = () => resolve();
          document.body.appendChild(s);
        });

      const root = document.getElementById('formlab');
      if (root) {
        root.removeAttribute('hidden');
        root.classList.add('active');
      }

      Promise.all([
        ensureScript('/scripts/fk-formlab-runtime.js', 'fk-lab-runtime'),
        ensureScript('/scripts/fk-formlab-tab-hotfix-runtime.js', 'fk-lab-hotfix'),
        ensureScript('/scripts/fk-v11-katha-navigation.js', 'fk-lab-katha-nav'),
      ]).then(() => {
        if (cancelled) return;
        const kathaTab = document.getElementById('fkTabKatha');
        if (kathaTab) kathaTab.click();
      });
      return () => {
        cancelled = true;
      };
    }

    setLoading(true);
    setSrcDoc('');

    async function loadTool() {
      try {
        if (activeTool === 'studio') {
          const res = await fetch('/scripts/fk-formlab-runtime.js');
          if (!res.ok) throw new Error('Failed to load 3D Studio runtime.');
          const text = await res.text();
          const match = text.match(/const\s+studioSourceBase64\s*=\s*"([^"]+)"/);
          if (!match) throw new Error('Could not locate 3D Studio engine source.');
          const html = decodeBase64Utf8(match[1]);
          if (!cancelled) {
            setSrcDoc(html);
            setLoading(false);
          }
        } else if (activeTool === 'contour') {
          const res = await fetch('/contour-studio-source.json');
          if (!res.ok) throw new Error('Failed to load Contour Studio source.');
          const html = await res.json();
          if (typeof html !== 'string') throw new Error('Invalid Contour Studio payload.');
          if (!cancelled) {
            setSrcDoc(html);
            setLoading(false);
          }
        } else if (activeTool === 'play') {
          const res = await fetch('/scripts/script-2.js');
          if (!res.ok) throw new Error('Failed to load STACK Arcade source.');
          const text = await res.text();
          const match = text.match(/const\s+stackDocument\s*=\s*("[\s\S]*?");\s*\n/);
          if (!match) throw new Error('Could not locate STACK Arcade source.');
          const html = JSON.parse(match[1]);
          if (!cancelled) {
            setSrcDoc(html);
            setLoading(false);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to initialize Lab.');
          setLoading(false);
        }
      }
    }

    loadTool();
    return () => {
      cancelled = true;
    };
  }, [activeTool]);

  return (
    <div className="fk-standalone-lab">
      <header className="fk-standalone-topbar">
        <a href="/" className="fk-standalone-brand">
          <svg viewBox="0 0 40 40" width="20" height="20" aria-hidden="true">
            <path d="M2 2h35L25 14H14v24H2z" fill="#ffffff" />
            <path d="M17 17h15L17 32z" fill="#e63946" />
          </svg>
          <span>FORMKALP / LAB</span>
        </a>

        <nav className="fk-standalone-tabs" aria-label="Switch FormLab tool">
          {TOOLS.map((t) => (
            <a
              key={t.id}
              href={`/lab?tool=${t.id}`}
              className={`fk-standalone-tab ${activeTool === t.id ? 'is-active' : ''}`}
            >
              {t.label}
            </a>
          ))}
        </nav>

        <a href="/" className="fk-standalone-back">
          Back to Site ↗
        </a>
      </header>

      <main className="fk-standalone-stage">
        {activeTool === 'katha' ? (
          <div className="fk-standalone-katha-wrap">
            <FormLabSection />
          </div>
        ) : loading ? (
          <div className="fk-standalone-status">
            <div className="fk-standalone-spinner" />
            <p>Launching {TOOLS.find((t) => t.id === activeTool)?.title}...</p>
          </div>
        ) : error ? (
          <div className="fk-standalone-status">
            <p style={{ color: '#f87171' }}>{error}</p>
            <a href="/" className="fk-standalone-back">Return to FormKalp</a>
          </div>
        ) : (
          <iframe
            key={activeTool}
            className="fk-standalone-iframe"
            srcDoc={srcDoc}
            title={TOOLS.find((t) => t.id === activeTool)?.title || 'FormKalp Lab'}
            allow="autoplay; fullscreen; clipboard-read; clipboard-write"
            allowFullScreen
          />
        )}
      </main>
    </div>
  );
}

export default function LabPage() {
  return (
    <Suspense
      fallback={
        <div className="fk-standalone-lab">
          <div className="fk-standalone-status">
            <p>Loading FormKalp Lab...</p>
          </div>
        </div>
      }
    >
      <LabWorkspaceInner />
    </Suspense>
  );
}
