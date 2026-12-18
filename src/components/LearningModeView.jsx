import React from 'react';
import { GraduationCap, CheckCircle2, AlertCircle } from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import StepPlayer from './StepPlayer';
import OperationPanel from './OperationPanel';
import OperationHistory from './OperationHistory';
import VoiceToggle from './VoiceToggle';

export default function LearningModeView({
  snapshot,
  trace,
  stepIndex,
  isPlaying,
  speed,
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
  onPrevStep,
  onNextStep,
  onTogglePlay,
  onRestartStep,
  onSelectStep,
  onSpeedChange,
  onClearHistory,
  onRunSampleInsertSearch,
  onRunSampleDeleteMerge,
}) {
  const activeStep = trace?.steps?.[stepIndex] || null;
  const displaySnapshot = activeStep ? activeStep.snapshot : snapshot;

  return (
    <div className="space-y-6">
      {/* Clean Page Header */}
      <div className="theme-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold">Learning Mode</h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              Enter your own values below and step through every split, merge, and pointer update
            </p>
          </div>
        </div>

        <VoiceToggle
          enabled={voiceEnabled}
          onToggle={onToggleVoice}
          voiceURI={voiceURI}
          onVoiceChange={onVoiceChange}
        />
      </div>

      {/* Direct Custom Input Panel right at the top for immediate hands-on learning */}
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

      {/* Visualizer */}
      <VisualizerCanvas
        snapshot={displaySnapshot}
        nodeStates={activeStep ? activeStep.nodeStates : {}}
        elementHighlights={activeStep ? activeStep.elementHighlights : {}}
        activeStepTitle={activeStep ? `${activeStep.operation} — ${activeStep.title}` : null}
        onRunSample={onRunSampleInsertSearch}
        onGenerateRandom={onGenerateRandom}
      />

      {/* Step-by-Step Timeline */}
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
      />

      <OperationHistory history={history} onClear={onClearHistory} compact />
    </div>
  );
}
