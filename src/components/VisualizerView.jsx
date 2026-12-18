import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import OperationPanel from './OperationPanel';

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
    <div className="space-y-6">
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
    </div>
  );
}
