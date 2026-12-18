import React, { useState } from 'react';
import { Code2 } from 'lucide-react';
import { ALGORITHMS_DATA } from '../data/educationalContent';

export default function AlgorithmsView() {
  const [selectedId, setSelectedId] = useState(ALGORITHMS_DATA[0].id);
  const current = ALGORITHMS_DATA.find((a) => a.id === selectedId) || ALGORITHMS_DATA[0];

  return (
    <div className="space-y-5">
      <section className="theme-card p-5 sm:p-6">
        <div className="mb-5">
          <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
            <Code2 className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            <span>Algorithms & Pseudocode</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Working principles, step-by-step logic, and pseudocode for every Unrolled Doubly Linked List operation.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {ALGORITHMS_DATA.map((algo) => {
            const active = algo.id === selectedId;
            return (
              <button
                key={algo.id}
                type="button"
                onClick={() => setSelectedId(algo.id)}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                }}
              >
                {algo.title}
              </button>
            );
          })}
        </div>

        {/* Selected Algorithm Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 space-y-4">
            <div className="theme-elevated p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-lg font-bold font-mono">{current.title}</h2>
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                >
                  {current.complexity}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {current.summary}
              </p>
            </div>

            <div className="theme-elevated p-4">
              <h3 className="text-sm font-bold mb-2.5">Step-by-Step Procedure</h3>
              <ol className="space-y-2 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {current.steps.map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                    >
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-2xl p-4 sm:p-5 h-full overflow-x-auto"
              style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-text)' }}
            >
              <div className="text-xs font-mono uppercase tracking-wider opacity-70 mb-3">
                Pseudocode — {current.title}
              </div>
              <pre className="text-xs sm:text-sm font-mono leading-relaxed whitespace-pre">
                {current.pseudocode}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
