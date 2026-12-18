import React from 'react';
import {
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Presentation,
  ListTree,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import VisualizerCanvas from './VisualizerCanvas';
import OperationPanel from './OperationPanel';
import StepPlayer from './StepPlayer';
import OperationHistory from './OperationHistory';

export default function VisualizerWorkspace({
  mode,
  onModeChange,
  snapshot,
  trace,
  stepIndex,
  isPlaying,
  speed,
  notification,
  history,
  isDemoScriptRunning,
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
  const isLearning = mode === 'learning';
  const activeStep = isLearning && trace?.steps?.[stepIndex] ? trace.steps[stepIndex] : null;
  const displaySnapshot = activeStep ? activeStep.snapshot : snapshot;
  const nodeStates = activeStep
    ? activeStep.nodeStates
    : trace?.steps?.length
    ? trace.steps[trace.steps.length - 1].nodeStates
    : {};
  const elementHighlights = activeStep
    ? activeStep.elementHighlights
    : trace?.steps?.length
    ? trace.steps[trace.steps.length - 1].elementHighlights
    : {};

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Mode Banner + Quick Summary */}
      <div className="theme-card p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: isLearning ? 'var(--accent-soft)' : 'var(--success-soft)',
              color: isLearning ? 'var(--accent)' : 'var(--success)',
            }}
          >
            {isLearning ? <GraduationCap className="w-5 h-5" /> : <Presentation className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-sm font-bold">
              {isLearning ? 'Learning Mode — Step-by-Step Guided Execution' : 'Demonstration Mode — Direct Faculty Presentation'}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isLearning
                ? 'Every operation is animated with before/after states and reasoning. Switch modes anytime without losing your list.'
                : `Capacity K = ${snapshot.capacity} • ${snapshot.nodeCount} node(s) • ${snapshot.totalElements} element(s) • Immediate updates`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => onModeChange(isLearning ? 'demo' : 'learning')}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            Switch to {isLearning ? 'Demonstration' : 'Learning'} Mode
          </button>
          {!isLearning && (
            <>
              <button
                type="button"
                onClick={onRunSampleInsertSearch}
                disabled={isDemoScriptRunning}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Demo Sample</span>
              </button>
              <button
                type="button"
                onClick={onDisplay}
                className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <ListTree className="w-3.5 h-3.5" />
                <span>Display</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--danger)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Result Notification Banner */}
      {notification && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl border flex items-start gap-2.5 text-sm"
          style={{
            backgroundColor: notification.type === 'error' ? 'var(--danger-soft)' : 'var(--success-soft)',
            borderColor: notification.type === 'error' ? 'var(--danger)' : 'var(--success)',
            color: notification.type === 'error' ? 'var(--danger)' : 'var(--success)',
          }}
        >
          {notification.type === 'error' ? (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          <div className="min-w-0">
            <span className="font-bold mr-1.5">{notification.title}:</span>
            <span className="font-mono text-xs sm:text-sm break-words">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Primary Interactive Visualizer */}
      <VisualizerCanvas
        snapshot={displaySnapshot}
        nodeStates={nodeStates}
        elementHighlights={elementHighlights}
        activeStepTitle={activeStep ? `${activeStep.operation} — ${activeStep.title}` : null}
        onRunSample={onRunSampleInsertSearch}
        onGenerateRandom={onGenerateRandom}
      />

      {/* Learning Mode: Step-by-Step Timeline Engine */}
      {isLearning && (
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
      )}

      {/* Controls & History Layout (2 columns on desktop, stacked on mobile/tablet) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-start">
        <div className="xl:col-span-7">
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
        <div className="xl:col-span-5">
          <OperationHistory history={history} onClear={onClearHistory} />
        </div>
      </div>
    </div>
  );
}
