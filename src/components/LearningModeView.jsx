import React, { useState } from 'react';
import { Play, Sparkles, GitMerge, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import StepPlayer from './StepPlayer';
import VoiceToggle from './VoiceToggle';
import ErrorBoundary from './ErrorBoundary';

export default function LearningModeView({
  snapshot,
  trace,
  stepIndex,
  isPlaying,
  speed,
  notification,
  isDemoScriptRunning,
  voiceEnabled,
  voiceURI,
  onToggleVoice,
  onVoiceChange,
  onInsert,
  onDelete,
  onSearch,
  onGet,
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onRestartStep,
  onSelectStep,
  onSpeedChange,
  onClearTrace,
  onRunSampleInsertSearch,
  onRunSampleDeleteMerge,
}) {
  const [quickOp, setQuickOp] = useState('insert');
  const [quickVal, setQuickVal] = useState('');
  const [quickErr, setQuickErr] = useState('');

  const activeStep = trace?.steps?.[stepIndex] || null;
  const displaySnapshot = activeStep ? activeStep.snapshot : snapshot;

  const handleQuickRun = (e) => {
    e.preventDefault();
    const trimmed = quickVal.trim();
    if (!trimmed || !/^-?\d+$/.test(trimmed)) {
      setQuickErr('Enter an integer');
      return;
    }
    const num = Number.parseInt(trimmed, 10);
    setQuickErr('');
    if (quickOp === 'insert') onInsert(num);
    else if (quickOp === 'delete') onDelete(num);
    else if (quickOp === 'search') onSearch(num);
    else if (quickOp === 'get') onGet(num);
    setQuickVal('');
  };

  return (
    <div className="space-y-5">
      {/* Clean Page Header (Title left, Voice + Sample Triggers right) */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Learning Mode</h2>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Enter any value or run a preset to step through splits, merges, and pointer updates.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <VoiceToggle
            enabled={voiceEnabled}
            onToggle={onToggleVoice}
            voiceURI={voiceURI}
            onVoiceChange={onVoiceChange}
          />
          <button
            type="button"
            disabled={isDemoScriptRunning}
            onClick={onRunSampleInsertSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sample (10..60)</span>
          </button>
          <button
            type="button"
            disabled={isDemoScriptRunning}
            onClick={onRunSampleDeleteMerge}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer disabled:opacity-50"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
          >
            <GitMerge className="w-3.5 h-3.5" style={{ color: 'var(--purple)' }} />
            <span>Sample Merge</span>
          </button>
        </div>
      </div>

      {/* Sleek Single-Bar Custom Input for Learning Mode */}
      <form
        onSubmit={handleQuickRun}
        className="theme-card p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5"
      >
        <div className="grid grid-cols-4 gap-1 p-1 rounded-xl shrink-0" style={{ backgroundColor: 'var(--bg-muted)' }}>
          {['insert', 'delete', 'search', 'get'].map((op) => {
            const active = quickOp === op;
            return (
              <button
                key={op}
                type="button"
                onClick={() => {
                  if (op !== quickOp) {
                    setQuickOp(op);
                    setQuickVal('');
                    setQuickErr('');
                    if (typeof onClearTrace === 'function') onClearTrace();
                  }
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  boxShadow: active ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {op}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          value={quickVal}
          disabled={isDemoScriptRunning}
          onChange={(e) => setQuickVal(e.target.value)}
          placeholder={quickOp === 'get' ? 'Enter 0-based index (e.g. 2)' : `Enter integer to ${quickOp} (e.g. 25)`}
          className="theme-input flex-1 px-3 py-2 text-sm font-mono min-w-0"
        />

        {quickErr && (
          <span className="text-xs flex items-center gap-1 shrink-0" style={{ color: 'var(--danger)' }}>
            <AlertTriangle className="w-3.5 h-3.5" />
            {quickErr}
          </span>
        )}

        <button
          type="submit"
          disabled={isDemoScriptRunning}
          className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white cursor-pointer touch-btn shrink-0 disabled:opacity-50"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Play className="w-3.5 h-3.5" />
          <span>Step Through</span>
        </button>
      </form>

      {notification && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl border flex items-center gap-2.5 text-sm"
          style={{
            backgroundColor: notification.type === 'error' ? 'var(--danger-soft)' : 'var(--success-soft)',
            borderColor: notification.type === 'error' ? 'var(--danger)' : 'var(--success)',
            color: notification.type === 'error' ? 'var(--danger)' : 'var(--success)',
          }}
        >
          {notification.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <div className="min-w-0">
            <span className="font-bold mr-1.5">{notification.title}:</span>
            <span className="font-mono text-xs sm:text-sm break-words">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Spacious Visualizer */}
      <ErrorBoundary title="Visualizer Display Recovery">
        <VisualizerCanvas
          snapshot={displaySnapshot}
          nodeStates={activeStep ? activeStep.nodeStates : {}}
          elementHighlights={activeStep ? activeStep.elementHighlights : {}}
          activeNodeId={activeStep?.activeNodeId || null}
          activeStepTitle={activeStep ? `${activeStep.operation} — ${activeStep.title}` : null}
          onRunSample={onRunSampleInsertSearch}
        />
      </ErrorBoundary>

      {/* Focused Step-by-Step Timeline */}
      <StepPlayer
        trace={trace}
        stepIndex={stepIndex}
        isPlaying={isPlaying}
        speed={speed}
        onPrev={onPrevStep}
        onNext={onNextStep}
        onTogglePlay={onTogglePlay}
        onRestart={onRestartStep}
        onSelectStep={onSelectStep}
        onSpeedChange={onSpeedChange}
        onRunSampleInsertSearch={onRunSampleInsertSearch}
        onRunSampleDeleteMerge={onRunSampleDeleteMerge}
        isDemoScriptRunning={isDemoScriptRunning}
        hideHeaderSamples
      />
    </div>
  );
}
