import React from 'react';
import { Gauge, Cpu, HardDrive } from 'lucide-react';
import { COMPLEXITY_DATA } from '../data/educationalContent';

export default function ComplexityView() {
  return (
    <div className="space-y-5">
      <section className="theme-card p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 mb-2">
          <Gauge className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <span>Time & Space Complexity Analysis</span>
        </h1>
        <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
          Let <strong>N</strong> be total elements and <strong>K</strong> be maximum node capacity. Because every node (in multi-node lists) holds at least{' '}
          <code className="font-mono">⌈K/2⌉</code> elements, the number of nodes is bounded by <code className="font-mono">O(N / K)</code>.
        </p>

        {/* Summary Space & Cache Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="theme-elevated p-4 flex items-start gap-3">
            <div className="p-2.5 rounded-xl shrink-0" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold mb-1">Space Complexity: O(N) with K× Lower Pointer Overhead</h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                A standard Doubly Linked List allocates 2 pointers (prev, next) per element = <code className="font-mono">2N</code> pointers. An Unrolled DLL allocates 2 pointers per node = roughly <code className="font-mono">2N / K</code> to <code className="font-mono">4N / K</code> pointers.
              </p>
            </div>
          </div>

          <div className="theme-elevated p-4 flex items-start gap-3">
            <div className="p-2.5 rounded-xl shrink-0" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}>
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold mb-1">CPU Cache Locality Advantage</h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Because <code className="font-mono">K</code> consecutive elements live in one contiguous array, a single cache-line fetch loads multiple values at once—making linear search and sequential scans significantly faster in hardware.
              </p>
            </div>
          </div>
        </div>

        {/* How Node Capacity (K) Affects Performance */}
        <div className="theme-elevated p-4 mb-6">
          <h2 className="text-sm font-bold mb-2">How Node Capacity (K) Affects Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <div>
              <strong className="block mb-0.5" style={{ color: 'var(--text-primary)' }}>Small K (e.g. K = 2)</strong>
              More nodes (<code className="font-mono">N/K</code>), more pointer hops for <code className="font-mono">GET(index)</code>, and higher pointer overhead—approaching a standard Doubly Linked List.
            </div>
            <div>
              <strong className="block mb-0.5" style={{ color: 'var(--text-primary)' }}>Balanced K (e.g. K = 4–8)</strong>
              Sweet spot between low pointer memory (<code className="font-mono">~2/K</code> pointers per item), fast <code className="font-mono">O(N/K)</code> index jumps, and small <code className="font-mono">O(K)</code> array shifts.
            </div>
            <div>
              <strong className="block mb-0.5" style={{ color: 'var(--text-primary)' }}>Very Large K</strong>
              Fewer pointer hops, but splitting, merging, and shifting elements inside a node become more expensive (<code className="font-mono">O(K)</code>) and nodes may hold more unused slots.
            </div>
          </div>
        </div>

        {/* Complexity Table (Responsive cards on mobile, table on md+) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}>
                <th className="py-3 px-3 font-semibold">Operation</th>
                <th className="py-3 px-3 font-semibold">Best</th>
                <th className="py-3 px-3 font-semibold">Average</th>
                <th className="py-3 px-3 font-semibold">Worst</th>
                <th className="py-3 px-3 font-semibold">Aux Space</th>
                <th className="py-3 px-3 font-semibold">Why?</th>
              </tr>
            </thead>
            <tbody>
              {COMPLEXITY_DATA.map((row) => (
                <tr key={row.operation} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <td className="py-3 px-3 font-mono font-bold">{row.operation}</td>
                  <td className="py-3 px-3 font-mono" style={{ color: 'var(--success)' }}>{row.timeBest}</td>
                  <td className="py-3 px-3 font-mono font-semibold" style={{ color: 'var(--accent)' }}>{row.timeAvg}</td>
                  <td className="py-3 px-3 font-mono" style={{ color: 'var(--warning)' }}>{row.timeWorst}</td>
                  <td className="py-3 px-3 font-mono">{row.space}</td>
                  <td className="py-3 px-3 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{row.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {COMPLEXITY_DATA.map((row) => (
            <div key={row.operation} className="theme-elevated p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-sm">{row.operation}</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                  Avg: {row.timeAvg}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                <div>Best: {row.timeBest}</div>
                <div>Worst: {row.timeWorst}</div>
                <div>Space: {row.space}</div>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{row.explanation}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
