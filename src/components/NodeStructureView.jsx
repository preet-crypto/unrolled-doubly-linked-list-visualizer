import React, { useState } from 'react';
import { Box, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';

export default function NodeStructureView() {
  const [sampleK, setSampleK] = useState(4);
  const [sampleSize, setSampleSize] = useState(3);

  const clampedSize = Math.min(sampleSize, sampleK);
  const slots = Array.from({ length: sampleK }, (_, idx) => (idx < clampedSize ? (idx + 1) * 10 : null));

  return (
    <div className="space-y-5">
      <section className="theme-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Box className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <span>Internal Structure of a Node</span>
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Adjust node capacity <code className="font-mono">K</code> and occupied count <code className="font-mono">size</code> to inspect how a single node stores data in memory.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 theme-elevated px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <label htmlFor="node-k" className="text-xs font-semibold">K:</label>
              <select
                id="node-k"
                value={sampleK}
                onChange={(e) => {
                  const newK = Number(e.target.value);
                  setSampleK(newK);
                  if (sampleSize > newK) setSampleSize(newK);
                }}
                className="theme-input px-2 py-1 text-xs font-mono font-bold cursor-pointer"
              >
                {[2, 3, 4, 5, 6, 7, 8].map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="node-size" className="text-xs font-semibold">Occupied:</label>
              <input
                id="node-size"
                type="range"
                min={0}
                max={sampleK}
                value={clampedSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-24 cursor-pointer"
              />
              <span className="text-xs font-mono font-bold">{clampedSize}/{sampleK}</span>
            </div>
          </div>
        </div>

        {/* Interactive Single Node Blueprint */}
        <div className="visualizer-scroll pb-3">
          <div
            className="inline-flex items-stretch gap-2 p-4 rounded-2xl border-2 min-w-max"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--accent)' }}
          >
            <div className="flex items-center gap-1 pr-2">
              <ArrowLeft className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <div className="px-3 py-3 rounded-xl border text-center" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}>
                <div className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>prev</div>
                <div className="text-xs font-mono font-bold mt-1">Ptr / NULL</div>
              </div>
            </div>

            <div className="flex items-stretch gap-2">
              {slots.map((val, idx) => (
                <div
                  key={idx}
                  className="w-16 py-3 rounded-xl border-2 flex flex-col items-center justify-center"
                  style={
                    val !== null
                      ? { backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent)', color: 'var(--text-primary)' }
                      : { backgroundColor: 'transparent', borderColor: 'var(--border-strong)', borderStyle: 'dashed', color: 'var(--text-muted)' }
                  }
                >
                  <span className="text-[10px] font-mono">arr[{idx}]</span>
                  <span className="text-base font-mono font-bold my-0.5">{val !== null ? val : 'NULL'}</span>
                  <span className="text-[9px] uppercase font-semibold">{val !== null ? 'used' : 'empty'}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1 pl-2">
              <div className="px-3 py-3 rounded-xl border text-center" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}>
                <div className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>next</div>
                <div className="text-xs font-mono font-bold mt-1">Ptr / NULL</div>
              </div>
              <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </div>
          </div>
        </div>

        {/* Field Explanations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-5">
          {[
            { name: 'prev', desc: 'Pointer storing the memory reference of the preceding node (NULL for HEAD).' },
            { name: 'elements[]', desc: `Contiguous fixed-capacity array storing up to K = ${sampleK} integers.` },
            { name: 'size', desc: `Current number of occupied positions (${clampedSize}). Valid indices are 0 to size - 1.` },
            { name: 'next', desc: 'Pointer storing the memory reference of the following node (NULL for TAIL).' },
            { name: 'K (Capacity)', desc: `Maximum slots per node (${sampleK}). Min occupancy policy is ⌈K/2⌉ = ${Math.ceil(sampleK / 2)}.` },
          ].map((field) => (
            <div key={field.name} className="theme-elevated p-3.5">
              <div className="font-mono font-bold text-sm mb-1" style={{ color: 'var(--accent)' }}>
                {field.name}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {field.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
