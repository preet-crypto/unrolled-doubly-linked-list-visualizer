import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Sparkles, ListTree, RotateCcw } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import OperationPanel from './OperationPanel';
import OperationHistory from './OperationHistory';
import ErrorBoundary from './ErrorBoundary';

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
  const [confirmHeaderReset, setConfirmHeaderReset] = useState(false);
  const finalStep = trace?.steps?.length ? trace.steps[trace.steps.length - 1] : null;

  return (
    <div className="space-y-5">
      {/* Distraction-Free Presentation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Demonstration Mode</h2>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Fast, presentation-ready controls for faculty demonstration • K = {snapshot.capacity}
          </p>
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
            <span>Run Demo (10..60)</span>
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
          {!confirmHeaderReset ? (
            <button
              type="button"
              onClick={() => setConfirmHeaderReset(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--danger)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl border" style={{ backgroundColor: 'var(--danger-soft)', borderColor: 'var(--danger)' }}>
              <span className="text-xs font-semibold" style={{ color: 'var(--danger)' }}>Clear?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmHeaderReset(false);
                }}
                className="px-2 py-0.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: 'var(--danger)' }}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmHeaderReset(false)}
                className="px-2 py-0.5 rounded-lg text-xs font-medium border cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
              >
                No
              </button>
            </div>
          )}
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

      {/* Side-by-Side Split: Focused Controls Left + Visualizer Right */}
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

      {/* Collapsible Operation History Accordion at bottom */}
      <OperationHistory history={history} onClear={onClearHistory} compact />
    </div>
  );
}
