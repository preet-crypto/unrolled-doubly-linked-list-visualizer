import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import OperationPanel from './OperationPanel';
import ErrorBoundary from './ErrorBoundary';

export default function VisualizerView({
  snapshot,
  trace,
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
  onDisplay,
  onReset,
  onGenerateRandom,
  onChangeCapacity,
  onRunSampleInsertSearch,
}) {
  const finalStep = trace?.steps?.length ? trace.steps[trace.steps.length - 1] : null;

  return (
    <div className="space-y-5">
      {/* Clean Page Header (Title left, Live Summary Pill right) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Visualizer Playground</h2>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Manage operations on the left and observe live doubly linked nodes on the right.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full border text-xs font-mono self-start sm:self-auto"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <span>K <strong style={{ color: 'var(--accent)' }}>{snapshot.capacity}</strong></span>
          <span style={{ color: 'var(--border-strong)' }}>·</span>
          <span>Nodes <strong>{snapshot.nodeCount}</strong></span>
          <span style={{ color: 'var(--border-strong)' }}>·</span>
          <span>Items <strong>{snapshot.totalElements}</strong></span>
        </div>
      </div>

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

      {/* Side-by-Side Split: Operation Control Panel Left + Visualizer Right */}
      <div className="grid grid-cols-1 md:grid-cols-[290px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] gap-5 items-start">
        <div>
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
        </div>

        <div className="min-w-0">
          <ErrorBoundary title="Visualizer Display Recovery">
            <VisualizerCanvas
              snapshot={snapshot}
              nodeStates={finalStep ? finalStep.nodeStates : {}}
              elementHighlights={finalStep ? finalStep.elementHighlights : {}}
              activeNodeId={finalStep ? finalStep.activeNodeId : null}
              onRunSample={onRunSampleInsertSearch}
              onGenerateRandom={onGenerateRandom}
              voiceEnabled={voiceEnabled}
              onToggleVoice={onToggleVoice}
              voiceURI={voiceURI}
              onVoiceChange={onVoiceChange}
            />
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
}
