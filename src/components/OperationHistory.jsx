import React, { useState } from 'react';
import { History, Trash2, Copy, Check, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function OperationHistory({ history, onClear, compact = false }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(!compact);

  const handleCopy = async () => {
    const text = history
      .map((item) => `${item.seq}. ${item.operation} - ${item.summary} (${item.time})`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="theme-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <History className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <h2 className="text-sm sm:text-base font-bold">Operation History</h2>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}
          >
            {history.length}
          </span>
          <span className="sm:hidden" style={{ color: 'var(--text-muted)' }}>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              {copied ? <Check className="w-3 h-3" style={{ color: 'var(--success)' }} /> : <Copy className="w-3 h-3" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={onClear}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-color)',
                color: 'var(--danger)',
              }}
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>

      {expanded && (
        <>
          {history.length === 0 ? (
            <p className="text-xs py-3 text-center" style={{ color: 'var(--text-muted)' }}>
              No operations recorded yet. Operations you run will appear here with timestamps.
            </p>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="theme-elevated px-3 py-2 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {item.success ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--success)' }} />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--danger)' }} />
                    )}
                    <span className="font-mono font-bold shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {item.seq}.
                    </span>
                    <span className="font-mono font-semibold truncate">{item.operation}</span>
                    <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
                      — {item.summary}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
