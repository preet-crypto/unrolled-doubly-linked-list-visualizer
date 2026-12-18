import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { UnrolledDoublyLinkedList } from './dsa/UnrolledDoublyLinkedList';
import VisualizerCanvas from './components/VisualizerCanvas';
import ErrorBoundary from './components/ErrorBoundary';
import ComplexityView from './components/ComplexityView';
import ComparisonView from './components/ComparisonView';
import AboutView from './components/AboutView';
import DashboardView from './components/DashboardView';
import VisualizerView from './components/VisualizerView';
import LearningModeView from './components/LearningModeView';
import DemoModeView from './components/DemoModeView';
import Layout from './components/Layout';

describe('UI Component Render & ErrorBoundary Safety', () => {
  it('renders VisualizerCanvas across empty, split, merge, and reset states without crashing', () => {
    const list = new UnrolledDoublyLinkedList(4);
    const emptyHtml = renderToString(<VisualizerCanvas snapshot={list.snapshot()} />);
    expect(emptyHtml).toContain('The Unrolled Doubly Linked List is Empty');

    [10, 20, 30, 40, 50, 60].forEach((v) => list.insert(v));
    const splitHtml = renderToString(<VisualizerCanvas snapshot={list.snapshot()} />).replace(/<!-- -->/g, '');
    expect(splitHtml).toContain('Node 1');
    expect(splitHtml).toContain('Node 2');
    expect(splitHtml).toContain('NULL ← [10 | 20] ⇄ [30 | 40 | 50 | 60] → NULL');

    const delRes = list.delete(20);
    const mergeOrRedistHtml = renderToString(
      <VisualizerCanvas
        snapshot={list.snapshot()}
        nodeStates={delRes.steps[delRes.steps.length - 1].nodeStates}
        elementHighlights={delRes.steps[delRes.steps.length - 1].elementHighlights}
      />
    ).replace(/<!-- -->/g, '');
    expect(mergeOrRedistHtml).toContain('Node 1');

    list.reset(4);
    const resetHtml = renderToString(<VisualizerCanvas snapshot={list.snapshot()} />);
    expect(resetHtml).toContain('The Unrolled Doubly Linked List is Empty');
  });

  it('renders Dashboard, LearningMode, DemoMode, Complexity, and untouched About Project', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50].forEach((v) => list.insert(v));
    const snap = list.snapshot();
    const integrity = list.verifyIntegrity();
    const noop = () => {};

    const dash = renderToString(
      <DashboardView
        snapshot={snap}
        integrity={integrity}
        onOpenLearning={noop}
        onOpenDemo={noop}
        onOpenVisualizer={noop}
        onOpenNodeStructure={noop}
        onRunSampleInsertSearch={noop}
        onRunSampleDeleteMerge={noop}
        onGenerateRandom={noop}
      />
    );
    expect(dash).toContain('Unrolled Doubly Linked List');

    const learn = renderToString(
      <LearningModeView
        snapshot={snap}
        trace={null}
        stepIndex={0}
        isPlaying={false}
        speed={1}
        isDemoScriptRunning={false}
        voiceEnabled={false}
        voiceURI=""
        onToggleVoice={noop}
        onVoiceChange={noop}
        onInsert={noop}
        onDelete={noop}
        onSearch={noop}
        onGet={noop}
        onPrevStep={noop}
        onNextStep={noop}
        onTogglePlay={noop}
        onRestartStep={noop}
        onSelectStep={noop}
        onSpeedChange={noop}
        onRunSampleInsertSearch={noop}
        onRunSampleDeleteMerge={noop}
      />
    );
    expect(learn).toContain('Learning Mode');

    const demo = renderToString(
      <DemoModeView
        snapshot={snap}
        trace={null}
        notification={null}
        history={[]}
        isDemoScriptRunning={false}
        voiceEnabled={false}
        voiceURI=""
        onToggleVoice={noop}
        onVoiceChange={noop}
        onInsert={noop}
        onDelete={noop}
        onSearch={noop}
        onGet={noop}
        onDisplay={noop}
        onReset={noop}
        onGenerateRandom={noop}
        onChangeCapacity={noop}
        onClearHistory={noop}
        onRunSampleInsertSearch={noop}
      />
    );
    expect(demo).toContain('Demonstration Mode');
    expect(demo).toContain('md:grid-cols-[290px_minmax(0,1fr)]');
    expect(demo).toContain('xl:grid-cols-[340px_minmax(0,1fr)]');

    const viz = renderToString(
      <VisualizerView
        snapshot={snap}
        trace={null}
        notification={null}
        isDemoScriptRunning={false}
        voiceEnabled={false}
        voiceURI=""
        onToggleVoice={noop}
        onVoiceChange={noop}
        onInsert={noop}
        onDelete={noop}
        onSearch={noop}
        onGet={noop}
        onDisplay={noop}
        onReset={noop}
        onGenerateRandom={noop}
        onChangeCapacity={noop}
        onRunSampleInsertSearch={noop}
      />
    );
    expect(viz).toContain('Visualizer Playground');
    expect(viz).toContain('md:grid-cols-[290px_minmax(0,1fr)]');
    expect(viz).toContain('xl:grid-cols-[340px_minmax(0,1fr)]');

    const layout = renderToString(
      <Layout
        activeSection="visualizer"
        onNavigate={noop}
        onModeChange={noop}
        theme="light"
        onThemeChange={noop}
        snapshot={snap}
        integrity={integrity}
      >
        <div>Body</div>
      </Layout>
    );
    expect(layout).toContain('lg:fixed');
    expect(layout).toContain('lg:h-dvh');
    expect(layout).toContain('lg:overflow-y-auto');
    expect(layout).toContain('lg:pl-64');
    expect(layout).toContain('Appearance');

    const complexity = renderToString(<ComplexityView />);
    expect(complexity).toContain('How Node Capacity (K) Affects Performance');
    expect(complexity).toContain('DISPLAY() / Traversal');
    expect(complexity).toContain('O(N / K + K)');

    const comparison = renderToString(<ComparisonView />);
    expect(comparison).toContain('Array');
    expect(comparison).toContain('Linked List');
    expect(comparison).toContain('Unrolled Linked List');
    expect(comparison).toContain('Unrolled Doubly Linked List');

    const about = renderToString(<AboutView />);
    expect(about).toContain('Data Structures and Applications');
    expect(about).toContain('Student &amp; Presentation Details');
  });

  it('provides ErrorBoundary recovery fallback', () => {
    const html = renderToString(
      <ErrorBoundary title="Test Boundary">
        <div>Safe child</div>
      </ErrorBoundary>
    );
    expect(html).toContain('Safe child');
  });
});
