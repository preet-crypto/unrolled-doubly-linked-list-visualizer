import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Gauge,
  GitBranch,
  GitMerge,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

function formatCompactStructure(snap) {
  if (!snap || !snap.nodes || snap.nodes.length === 0) return 'NULL (empty)';
  return snap.nodes.map((n) => `${n.id}:[${n.values.join(', ')}]`).join(' ⇄ ');
}

export default function StepPlayer({
  trace,
  stepIndex,
  isPlaying,
  speed,
  onPrev,
  onNext,
  onTogglePlay,
  onRestart,
  onSelectStep,
  onSpeedChange,
  onRunSampleInsertSearch,
  onRunSampleDeleteMerge,
  isDemoScriptRunning,
  hideHeaderSamples = false,
}) {
  const [showDetailsMobile, setShowDetailsMobile] = useState(true);

  const steps = trace?.steps || [];
  const currentStep = steps[stepIndex] || null;
  const totalSteps = steps.length;

  const transitionBadge =
    currentStep?.transitionType === 'split'
      ? { label: 'Node Split (1 → 2)', icon: GitBranch, bg: 'var(--warning-soft)', color: 'var(--warning)' }
      : currentStep?.transitionType === 'merge'
      ? { label: 'Node Merge (2 → 1)', icon: GitMerge, bg: 'var(--purple-soft)', color: 'var(--purple)' }
      : currentStep?.transitionType === 'redistribute'
      ? { label: 'Redistribution', icon: ArrowLeftRight, bg: 'var(--warning-soft)', color: 'var(--warning)' }
      : null;

  return (
    <section className="theme-card p-4 sm:p-5">
      {/* Header + Sample Walkthrough Triggers */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
            <span>Step-by-Step Execution Timeline</span>
            {currentStep && (
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              >
                {currentStep.operation}
              </span>
            )}
          </h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Inspect why each pointer, slot, split, merge, or redistribution happens
          </p>
        </div>

        {/* Guided Sample Buttons (Section 12) */}
        {!hideHeaderSamples && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isDemoScriptRunning}
              onClick={onRunSampleInsertSearch}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer touch-btn disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
              title="K=4: insert 10..60, search(30)=2, get(2)=30"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Run Example (10..60)</span>
            </button>
            <button
              type="button"
              disabled={isDemoScriptRunning}
              onClick={onRunSampleDeleteMerge}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer touch-btn disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
              title="K=4: insert 10..50, delete(20) -> merge to [10,30,40,50]"
            >
              <GitMerge className="w-3.5 h-3.5" style={{ color: 'var(--purple)' }} />
              <span>Run Delete/Merge Example</span>
            </button>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div
        className="theme-elevated p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4"
      >
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={onRestart}
            disabled={totalSteps === 0}
            className="p-2 rounded-lg border cursor-pointer disabled:opacity-40"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
            title="Restart operation timeline"
            aria-label="Restart"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onPrev}
            disabled={stepIndex <= 0}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer disabled:opacity-40"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
            title="Previous Step"
          >
            <SkipBack className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            disabled={totalSteps <= 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer disabled:opacity-40"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={stepIndex >= totalSteps - 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer disabled:opacity-40"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
            title="Next Step"
          >
            <span>Next</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Step Counter & Animation Speed */}
        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-xs font-mono font-semibold" style={{ color: 'var(--text-secondary)' }}>
            {totalSteps > 0 ? `Step ${stepIndex + 1} / ${totalSteps}` : 'No active trace'}
          </span>

          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
            <label htmlFor="anim-speed" className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Speed:
            </label>
            <select
              id="anim-speed"
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="theme-input px-2 py-1 text-xs font-mono font-semibold cursor-pointer"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>
          </div>
        </div>
      </div>

      {/* Step Pills Timeline */}
      {totalSteps > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3">
          {steps.map((s, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={`${s.operation}-${s.stepNumber}`}
                type="button"
                onClick={() => onSelectStep(idx)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {idx + 1}. {s.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Current Step Explanation & 8-Part Breakdown */}
      {currentStep ? (
        <div className="space-y-3">
          {/* Primary Explanation Callout */}
          <div
            className="p-3.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'color-mix(in srgb, var(--accent) 30%, transparent)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="text-sm font-bold" style={{ color: 'var(--accent-text)' }}>
                {currentStep.title}
              </div>
              {transitionBadge && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold"
                  style={{ backgroundColor: transitionBadge.bg, color: transitionBadge.color }}
                >
                  <transitionBadge.icon className="w-3.5 h-3.5" />
                  {transitionBadge.label}
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {currentStep.explanation}
            </p>
          </div>

          {/* Expandable Detailed Breakdown (compact on mobile) */}
          <div className="border rounded-xl overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
            <button
              type="button"
              onClick={() => setShowDetailsMobile((v) => !v)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
            >
              <span>Execution State & Before/After Details</span>
              {showDetailsMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showDetailsMobile && (
              <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-semibold block mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    1. Operation Name
                  </span>
                  <span className="font-mono font-semibold">{currentStep.operation}</span>
                </div>
                <div>
                  <span className="font-semibold block mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    2. Node Accessed
                  </span>
                  <span className="font-mono font-semibold">{currentStep.activeNodeId || 'None'}</span>
                </div>
                <div>
                  <span className="font-semibold block mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    3. Changes Made
                  </span>
                  <span>{currentStep.changesMade}</span>
                </div>
                <div>
                  <span className="font-semibold block mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    4. Pointer Updates
                  </span>
                  {currentStep.pointerUpdates?.length > 0 ? (
                    <ul className="space-y-0.5 font-mono">
                      {currentStep.pointerUpdates.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>None in this step</span>
                  )}
                </div>
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="p-2.5 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                    <span className="font-semibold block mb-1" style={{ color: 'var(--text-muted)' }}>
                      Initial Structure (Before Operation)
                    </span>
                    <code className="font-mono text-[11px] break-all">
                      {formatCompactStructure(trace.beforeSnapshot)}
                    </code>
                  </div>
                  <div className="p-2.5 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                    <span className="font-semibold block mb-1" style={{ color: 'var(--text-muted)' }}>
                      Final Structure (After Operation)
                    </span>
                    <code className="font-mono text-[11px] break-all">
                      {formatCompactStructure(trace.afterSnapshot)}
                    </code>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className="p-4 rounded-xl text-xs sm:text-sm text-center"
          style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
        >
          Perform any operation (Insert, Delete, Search, Get) or click <strong>Run Example (10..60)</strong> to step through every state change interactively.
        </div>
      )}
    </section>
  );
}
