import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Sparkles,
  Play,
  Layers,
} from 'lucide-react';
import VoiceToggle from './VoiceToggle';

const NODE_STYLE_MAP = {
  normal: {
    border: 'var(--border-strong)',
    bg: 'var(--node-bg)',
    badgeText: null,
    badgeBg: null,
    badgeColor: null,
  },
  selected: {
    border: 'var(--accent)',
    bg: 'var(--node-bg)',
    badgeText: 'ACCESSED',
    badgeBg: 'var(--accent-soft)',
    badgeColor: 'var(--accent-text)',
  },
  splitting: {
    border: 'var(--warning)',
    bg: 'var(--node-bg)',
    badgeText: 'SPLITTING',
    badgeBg: 'var(--warning-soft)',
    badgeColor: 'var(--warning)',
  },
  merging: {
    border: 'var(--purple)',
    bg: 'var(--node-bg)',
    badgeText: 'MERGING',
    badgeBg: 'var(--purple-soft)',
    badgeColor: 'var(--purple)',
  },
  redistributing: {
    border: 'var(--warning)',
    bg: 'var(--node-bg)',
    badgeText: 'REDISTRIBUTE',
    badgeBg: 'var(--warning-soft)',
    badgeColor: 'var(--warning)',
  },
  found: {
    border: 'var(--success)',
    bg: 'var(--node-bg)',
    badgeText: 'FOUND',
    badgeBg: 'var(--success-soft)',
    badgeColor: 'var(--success)',
  },
};

function getSlotStyle(highlight) {
  switch (highlight) {
    case 'inserted':
      return {
        borderColor: 'var(--success)',
        backgroundColor: 'var(--success-soft)',
        color: 'var(--success)',
        tag: 'NEW',
      };
    case 'deleted':
      return {
        borderColor: 'var(--danger)',
        backgroundColor: 'var(--danger-soft)',
        color: 'var(--danger)',
        tag: 'DEL',
      };
    case 'found':
      return {
        borderColor: 'var(--success)',
        backgroundColor: 'var(--success-soft)',
        color: 'var(--success)',
        tag: 'MATCH',
      };
    case 'examining':
      return {
        borderColor: 'var(--accent)',
        backgroundColor: 'var(--accent-soft)',
        color: 'var(--accent-text)',
        tag: 'SCAN',
      };
    case 'moving':
      return {
        borderColor: 'var(--warning)',
        backgroundColor: 'var(--warning-soft)',
        color: 'var(--warning)',
        tag: 'MOVE',
      };
    default:
      return null;
  }
}

export default function VisualizerCanvas({
  snapshot,
  nodeStates = {},
  elementHighlights = {},
  activeNodeId = null,
  activeStepTitle,
  onRunSample,
  onGenerateRandom,
  compactMode = false,
  voiceEnabled = false,
  onToggleVoice,
  voiceURI = '',
  onVoiceChange,
}) {
  const [copied, setCopied] = useState(false);
  const nodeRefs = useRef({});

  const resolvedActiveNodeId =
    activeNodeId || Object.keys(nodeStates)[0] || null;

  useEffect(() => {
    if (!resolvedActiveNodeId) return;
    const el = nodeRefs.current[resolvedActiveNodeId];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [resolvedActiveNodeId, snapshot.nodeCount]);

  const notationText =
    snapshot.nodes.length === 0
      ? 'NULL'
      : `NULL ← ${snapshot.nodes.map((n) => `[${n.values.join(' | ')}]`).join(' ⇄ ')} → NULL`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(notationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section className="theme-card p-4 sm:p-5">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold">Interactive Linked-List Visualizer</h2>
          <div className="flex items-center gap-2 flex-wrap mt-1.5">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              title="Maximum number of integer slots inside each node array (K)"
            >
              Capacity K = {snapshot.capacity}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium"
              style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}
              title="Minimum elements required per node in multi-node lists: ceil(K / 2)"
            >
              Min Occupancy ⌈K/2⌉ = {snapshot.minOccupancy}
            </span>
          </div>
          {activeStepTitle && (
            <p className="text-xs sm:text-sm mt-1.5 font-medium" style={{ color: 'var(--accent)' }}>
              Active Step: {activeStepTitle}
            </p>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-2 self-start sm:self-auto">
          {onToggleVoice && (
            <VoiceToggle
              enabled={voiceEnabled}
              onToggle={onToggleVoice}
              voiceURI={voiceURI}
              onVoiceChange={onVoiceChange}
              compact
            />
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
            title="Copy doubly linked notation"
          >
            {copied ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Color / State Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs mb-4 pb-3 border-b" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full border-2" style={{ borderColor: 'var(--border-strong)' }} />
          Normal
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          Selected / Scan
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--success)' }} />
          Inserted / Match
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--warning)' }} />
          Split / Move
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--purple)' }} />
          Merge
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--danger)' }} />
          Deleted
        </span>
      </div>

      {/* Empty State or Horizontal Node Canvas */}
      {snapshot.nodes.length === 0 ? (
        <div
          className="rounded-xl border border-dashed p-8 sm:p-10 text-center"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <div
            className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold mb-1">The Unrolled Doubly Linked List is Empty</h3>
          <p className="text-sm max-w-md mx-auto mb-5" style={{ color: 'var(--text-muted)' }}>
            Both <code className="font-mono">head</code> and <code className="font-mono">tail</code> point to{' '}
            <code className="font-mono">NULL</code>. Insert an integer below or run a guided demonstration.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {onRunSample && (
              <button
                type="button"
                onClick={onRunSample}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer touch-btn"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Play className="w-4 h-4" />
                Run Sample (10..60)
              </button>
            )}
            {onGenerateRandom && (
              <button
                type="button"
                onClick={onGenerateRandom}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border cursor-pointer touch-btn"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                Generate Random Data
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="visualizer-scroll pb-3">
          <div className="inline-flex items-center gap-2 sm:gap-3 min-w-full py-2 px-1">
            {/* Left NULL terminator */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
              >
                NULL
              </div>
              <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            </div>

            <AnimatePresence mode="sync" initial={false}>
              {snapshot.nodes.map((node, idx) => {
                const stateKey = nodeStates[node.id] || 'normal';
                const styleCfg = NODE_STYLE_MAP[stateKey] || NODE_STYLE_MAP.normal;
                const emptySlots = node.capacity - node.size;

                return (
                  <motion.div
                    key={node.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2 sm:gap-3 shrink-0"
                  >
                    <div
                      ref={(el) => {
                        if (el) nodeRefs.current[node.id] = el;
                        else delete nodeRefs.current[node.id];
                      }}
                      className="rounded-2xl border-2 p-3 shrink-0 transition-colors"
                      style={{
                        backgroundColor: styleCfg.bg,
                        borderColor: styleCfg.border,
                        boxShadow:
                          stateKey !== 'normal'
                            ? '0 0 0 3px color-mix(in srgb, ' + styleCfg.border + ' 18%, transparent)'
                            : 'var(--shadow-sm)',
                        minWidth: compactMode ? '205px' : '230px',
                      }}
                    >
                      {/* Top Metadata Row */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold">
                            Node {node.nodeNumber}
                          </span>
                          <span
                            className="text-[11px] font-mono px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-muted)' }}
                          >
                            {node.id}
                          </span>
                          {node.isHead && (
                            <span
                              className="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase"
                              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                              title="HEAD: First node in the list (prev = NULL)"
                            >
                              HEAD
                            </span>
                          )}
                          {node.isTail && (
                            <span
                              className="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase"
                              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
                              title="TAIL: Last node in the list (next = NULL)"
                            >
                              TAIL
                            </span>
                          )}
                        </div>
                        {styleCfg.badgeText && (
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide"
                            style={{ backgroundColor: styleCfg.badgeBg, color: styleCfg.badgeColor }}
                          >
                            {styleCfg.badgeText}
                          </span>
                        )}
                      </div>

                      {/* Node Visual Box: [ PREV | ELEMENTS... | NEXT ] */}
                      <div className="flex items-stretch gap-1.5">
                        {/* PREV Pointer Block */}
                        <div
                          className="w-12 rounded-xl border px-1 py-1.5 flex flex-col items-center justify-center text-center shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-color)',
                          }}
                          title={`Previous pointer: ${node.prevId || 'NULL'}`}
                        >
                          <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            PREV
                          </span>
                          <span className="text-[11px] font-mono font-semibold mt-0.5">
                            {node.prevId || 'NULL'}
                          </span>
                        </div>

                        {/* Array Slots */}
                        <div className="flex items-stretch gap-1">
                          {node.elements.map((val, slotIdx) => {
                            const isOccupied = slotIdx < node.size;
                            const highlight = elementHighlights[`${node.id}:${slotIdx}`];
                            const customSlot = getSlotStyle(highlight);
                            const globalIdx = node.globalStartIndex + slotIdx;

                            return (
                              <motion.div
                                key={`${node.id}-slot-${slotIdx}`}
                                layout
                                className="min-w-[42px] rounded-xl border px-1.5 py-1.5 flex flex-col items-center justify-center text-center relative"
                                style={
                                  customSlot
                                    ? {
                                        borderColor: customSlot.borderColor,
                                        backgroundColor: customSlot.backgroundColor,
                                        color: customSlot.color,
                                        borderWidth: '2px',
                                      }
                                    : isOccupied
                                    ? {
                                        borderColor: 'var(--border-strong)',
                                        backgroundColor: 'var(--node-slot-bg)',
                                        color: 'var(--text-primary)',
                                      }
                                    : {
                                        borderColor: 'var(--border-color)',
                                        backgroundColor: 'transparent',
                                        color: 'var(--text-muted)',
                                        borderStyle: 'dashed',
                                      }
                                }
                              >
                                {customSlot && (
                                  <span
                                    className="text-[8px] font-extrabold uppercase tracking-wider leading-none mb-0.5"
                                    style={{ color: customSlot.color }}
                                  >
                                    {customSlot.tag}
                                  </span>
                                )}
                                <span className="text-sm font-mono font-bold leading-tight">
                                  {isOccupied ? val : '—'}
                                </span>
                                <span className="text-[9px] font-mono opacity-75 mt-0.5">
                                  {isOccupied ? `#${globalIdx}` : `s${slotIdx}`}
                                </span>
                              </motion.div>
                            );
                          })}
                        </div>

                        {/* NEXT Pointer Block */}
                        <div
                          className="w-12 rounded-xl border px-1 py-1.5 flex flex-col items-center justify-center text-center shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-color)',
                          }}
                          title={`Next pointer: ${node.nextId || 'NULL'}`}
                        >
                          <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            NEXT
                          </span>
                          <span className="text-[11px] font-mono font-semibold mt-0.5">
                            {node.nextId || 'NULL'}
                          </span>
                        </div>
                      </div>

                      {/* Footer Occupancy Row */}
                      <div className="mt-2.5 flex items-center justify-between gap-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        <span title="Occupied elements currently stored in this node vs capacity K">
                          Occupied: <strong style={{ color: 'var(--text-primary)' }}>{node.size}</strong> / {node.capacity}
                        </span>
                        <span title="Available unused slots remaining before this node splits">
                          Empty slots: <strong style={{ color: 'var(--text-primary)' }}>{emptySlots}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Bidirectional Link Arrow between adjacent nodes */}
                    {idx < snapshot.nodes.length - 1 && (
                      <div className="flex flex-col items-center justify-center px-0.5 shrink-0" title="Doubly linked (next ⇄ prev)">
                        <ArrowLeftRight className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Right NULL terminator */}
            <div className="flex items-center gap-1.5 shrink-0">
              <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <div
                className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
              >
                NULL
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Linked Notation Strip */}
      <div
        className="mt-3 px-3 py-2 rounded-xl text-xs font-mono overflow-x-auto whitespace-nowrap"
        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
      >
        <span className="font-semibold mr-2" style={{ color: 'var(--text-muted)' }}>Structure:</span>
        {notationText}
      </div>
    </section>
  );
}
