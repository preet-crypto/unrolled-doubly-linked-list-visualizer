import React from 'react';
import { Scale } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/educationalContent';

export default function ComparisonView() {
  return (
    <div className="space-y-5">
      <section className="theme-card p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 mb-2">
          <Scale className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <span>Linked List Comparison</span>
        </h1>
        <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
          Side-by-side comparison of Singly Linked List, Doubly Linked List, and Unrolled Doubly Linked List.
        </p>

        {/* Desktop / Tablet Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-strong)' }}>
                <th className="py-3 px-3 font-semibold" style={{ color: 'var(--text-muted)' }}>Criterion</th>
                <th className="py-3 px-3 font-semibold">Singly Linked List</th>
                <th className="py-3 px-3 font-semibold">Doubly Linked List</th>
                <th className="py-3 px-3 font-bold" style={{ color: 'var(--accent)' }}>Unrolled Doubly Linked List</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <td className="py-3 px-3 font-semibold">{row.criterion}</td>
                  <td className="py-3 px-3" style={{ color: 'var(--text-secondary)' }}>{row.sll}</td>
                  <td className="py-3 px-3" style={{ color: 'var(--text-secondary)' }}>{row.dll}</td>
                  <td className="py-3 px-3 font-medium" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                    {row.udll}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Comparison Cards */}
        <div className="md:hidden space-y-3">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.criterion} className="theme-elevated p-3.5 space-y-2 text-xs">
              <div className="font-bold text-sm">{row.criterion}</div>
              <div className="space-y-1.5">
                <div>
                  <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>SLL: </span>
                  <span>{row.sll}</span>
                </div>
                <div>
                  <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>DLL: </span>
                  <span>{row.dll}</span>
                </div>
                <div className="p-2 rounded-lg font-medium" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>
                  <span className="font-bold">Unrolled DLL: </span>
                  <span>{row.udll}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
