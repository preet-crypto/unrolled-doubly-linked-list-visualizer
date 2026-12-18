import React from 'react';
import {
  GraduationCap,
  Presentation,
  ArrowLeftRight,
  ArrowLeft,
  ArrowRight,
  Layers,
  Hash,
  Gauge,
  Activity,
  Play,
  Shuffle,
  Network,
  Box,
} from 'lucide-react';

export default function DashboardView({
  snapshot,
  integrity,
  onOpenLearning,
  onOpenDemo,
  onOpenVisualizer,
  onOpenNodeStructure,
  onRunSampleInsertSearch,
  onRunSampleDeleteMerge,
  onGenerateRandom,
}) {
  const statusText =
    snapshot.nodeCount === 0
      ? 'Empty (NULL)'
      : snapshot.nodes.some((n) => n.size === snapshot.capacity)
      ? 'Active (Has Full Node)'
      : 'Active & Balanced';

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Hero Project Header */}
      <section className="theme-card p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
            >
              <span>Data Structures & Applications Project</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Unrolled Doubly Linked List
            </h1>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              An interactive visualizer for a cache-friendly hybrid data structure where each doubly linked node stores an array of up to{' '}
              <strong className="font-mono">K</strong> integers—reducing pointer memory overhead while supporting bidirectional traversal, splitting, merging, and redistribution.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRunSampleInsertSearch}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer touch-btn"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Play className="w-4 h-4" />
              <span>Run Sample (10..60)</span>
            </button>
            <button
              type="button"
              onClick={onGenerateRandom}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border cursor-pointer touch-btn"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Shuffle className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>Random Data</span>
            </button>
          </div>
        </div>
      </section>

      {/* Live Metrics Grid (Single col mobile, 2 cols tablet, 4 cols desktop) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <div className="theme-card p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Node Capacity (K)</div>
            <div className="text-xl font-extrabold font-mono">{snapshot.capacity}</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Min occupancy: {snapshot.minOccupancy}</div>
          </div>
        </div>

        <div className="theme-card p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}>
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Total Elements</div>
            <div className="text-xl font-extrabold font-mono">{snapshot.totalElements}</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Insertion order preserved</div>
          </div>
        </div>

        <div className="theme-card p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--purple-soft)', color: 'var(--purple)' }}>
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Total Nodes</div>
            <div className="text-xl font-extrabold font-mono">{snapshot.nodeCount}</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {snapshot.nodeCount > 0 ? `Head: ${snapshot.nodes[0].id}, Tail: ${snapshot.nodes[snapshot.nodeCount - 1].id}` : 'No nodes allocated'}
            </div>
          </div>
        </div>

        <div className="theme-card p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--warning-soft)', color: 'var(--warning)' }}>
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Current List Status</div>
            <div className="text-sm sm:text-base font-bold">{statusText}</div>
            <div className="text-[11px]" style={{ color: integrity.valid ? 'var(--success)' : 'var(--danger)' }}>
              {integrity.valid ? 'Pointers Verified ✓' : 'Pointer Error'}
            </div>
          </div>
        </div>
      </section>

      {/* Two Prominent Mode Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="theme-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                MODE 1
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold mb-2">LEARNING MODE</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              Understand every operation step by step. Watch node accesses, array shifts, node splits, merges, and redistributions with before-and-after snapshots and explanations of <strong>why</strong> each change happens.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLearning}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white cursor-pointer touch-btn"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Enter Learning Mode
          </button>
        </div>

        <div className="theme-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}>
                <Presentation className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}>
                MODE 2
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold mb-2">DEMONSTRATION MODE</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              Clean, distraction-free interface built for presenting directly to college faculty. Execute Insert, Delete, Search, Get, and Display immediately without switching away from your current list.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold border cursor-pointer touch-btn"
            style={{
              backgroundColor: 'var(--success-soft)',
              borderColor: 'var(--success)',
              color: 'var(--success)',
            }}
          >
            Enter Demonstration Mode
          </button>
        </div>
      </section>

      {/* Architecture Mini-Diagram + Quick Actions */}
      <section className="theme-card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold">How an Unrolled Doubly Linked List Works (K = 4 Example)</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Each node packs multiple elements in contiguous array slots alongside prev and next pointers
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenVisualizer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              <Network className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>Open Visualizer</span>
            </button>
            <button
              type="button"
              onClick={onOpenNodeStructure}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              <Box className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>Inspect Node Anatomy</span>
            </button>
          </div>
        </div>

        {/* Visual Mini Diagram */}
        <div className="visualizer-scroll pb-2">
          <div className="inline-flex items-center gap-2 sm:gap-3 py-2">
            <span className="px-2 py-1 rounded text-xs font-mono font-bold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-muted)' }}>
              NULL
            </span>
            <ArrowLeft className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />

            <div className="rounded-xl border px-3 py-2 flex items-center gap-2 shrink-0" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--accent)' }}>
              <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>PREV</span>
              <div className="flex gap-1">
                {[10, 20, '—', '—'].map((v, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold border"
                    style={{
                      backgroundColor: typeof v === 'number' ? 'var(--bg-surface)' : 'transparent',
                      borderColor: 'var(--border-strong)',
                      borderStyle: typeof v === 'number' ? 'solid' : 'dashed',
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>NEXT</span>
            </div>

            <ArrowLeftRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />

            <div className="rounded-xl border px-3 py-2 flex items-center gap-2 shrink-0" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--success)' }}>
              <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>PREV</span>
              <div className="flex gap-1">
                {[30, 40, 50, 60].map((v, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold border"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
                  >
                    {v}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>NEXT</span>
            </div>

            <ArrowRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            <span className="px-2 py-1 rounded text-xs font-mono font-bold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-muted)' }}>
              NULL
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t flex flex-wrap items-center gap-2 text-xs" style={{ borderColor: 'var(--border-color)' }}>
          <span style={{ color: 'var(--text-muted)' }}>Quick Examples:</span>
          <button
            type="button"
            onClick={onRunSampleInsertSearch}
            className="px-2.5 py-1 rounded-lg font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
          >
            Insert 10..60 + Search(30) + Get(2)
          </button>
          <button
            type="button"
            onClick={onRunSampleDeleteMerge}
            className="px-2.5 py-1 rounded-lg font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--purple-soft)', color: 'var(--purple)' }}
          >
            Insert 10..50 + Delete(20) Merge
          </button>
        </div>
      </section>
    </div>
  );
}
