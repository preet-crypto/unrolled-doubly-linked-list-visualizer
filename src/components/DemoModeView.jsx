import React from 'react';
import { Presentation, CheckCircle2, AlertCircle, Sparkles, ListTree, RotateCcw } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import OperationPanel from './OperationPanel';
import OperationHistory from './OperationHistory';

export default function DemoModeView({
  snapshot,
  trace,
  notification,
  history,
  isDemoScriptRunning,
  voiceEnabled,
  voiceURI,
  onToggleVoice,
  onVoiceChange,
  onInsert,
  onDelete,
  onSearch,
  onGet,
  onDisplay,
  onReset,
  onGenerateRandom,
  onChangeCapacity,
  onClearHistory,
  onRunSampleInsertSearch,
}) {
  const finalStep = trace?.steps?.length ? trace.steps[trace.steps.length - 1] : null;

  return (
    <div className="space-y-6">
      {/* Clean Distraction-Free Presentation Header */}
      <div className="theme-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
          >
            <Presentation className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold">Demonstration Mode</h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              Capacity K = {snapshot.capacity} • {snapshot.nodeCount} node(s) • {snapshot.totalElements} element(s)
            </p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={onRunSampleInsertSearch}
            disabled={isDemoScriptRunning}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Demo Sample (10..60)</span>
          </button>
          <button
            type="button"
            onClick={onDisplay}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <ListTree className="w-3.5 h-3.5" />
            <span>Display</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--danger)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {notification && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl border flex items-center gap-2.5 text-sm"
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

      <VisualizerCanvas
        snapshot={snapshot}
        nodeStates={finalStep ? finalStep.nodeStates : {}}
        elementHighlights={finalStep ? finalStep.elementHighlights : {}}
        onRunSample={onRunSampleInsertSearch}
        onGenerateRandom={onGenerateRandom}
        voiceEnabled={voiceEnabled}
        onToggleVoice={onToggleVoice}
        voiceURI={voiceURI}
        onVoiceChange={onVoiceChange}
      />

      <OperationPanel
        capacity={snapshot.capacity}
        onInsert={onInsert}
        onDelete={onDelete}
        onSearch={onSearch}
        onGet={onGet}
        onDisplay={onDisplay}
        onReset={onReset}
        onGenerateRandom={onGenerateRandom}
        onChangeCapacity={onChangeCapacity}
        disabled={isDemoScriptRunning}
      />

      <OperationHistory history={history} onClear={onClearHistory} compact />
    </div>
  );
}
