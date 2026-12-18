import React, { useState, useRef, useEffect, useCallback } from 'react';
import { UnrolledDoublyLinkedList } from './dsa/UnrolledDoublyLinkedList';
import { speakText, stopSpeaking } from './utils/voiceNarrator';
import Layout from './components/Layout';
import DashboardView from './components/DashboardView';
import VisualizerView from './components/VisualizerView';
import LearningModeView from './components/LearningModeView';
import DemoModeView from './components/DemoModeView';
import NodeStructureView from './components/NodeStructureView';
import AlgorithmsView from './components/AlgorithmsView';
import ComplexityView from './components/ComplexityView';
import ComparisonView from './components/ComparisonView';
import AboutView from './components/AboutView';

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function App() {
  const listRef = useRef(new UnrolledDoublyLinkedList(4));
  const demoTimerRef = useRef(null);

  const [activeSection, setActiveSection] = useState('dashboard');
  const [mode, setMode] = useState('learning');
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('udll_theme');
      return ['light', 'dark', 'eye-comfort'].includes(saved) ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceURI, setVoiceURI] = useState('');

  const [snapshot, setSnapshot] = useState(() => new UnrolledDoublyLinkedList(4).snapshot());
  const [integrity, setIntegrity] = useState(() => new UnrolledDoublyLinkedList(4).verifyIntegrity());
  const [trace, setTrace] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [history, setHistory] = useState([]);
  const [notification, setNotification] = useState(null);
  const [isDemoScriptRunning, setIsDemoScriptRunning] = useState(false);

  // Sync theme to <html data-theme="..."> and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('udll_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Speak step explanation when stepping in Learning Mode
  useEffect(() => {
    if (!voiceEnabled || activeSection !== 'learning') return;
    const activeStep = trace?.steps?.[stepIndex];
    if (activeStep?.explanation) {
      speakText(activeStep.explanation, { enabled: true, voiceURI });
    }
  }, [voiceEnabled, voiceURI, activeSection, trace, stepIndex]);

  // Step-by-step auto-playback effect in Learning Mode
  useEffect(() => {
    if (!isPlaying || !trace?.steps?.length) return undefined;
    if (stepIndex >= trace.steps.length - 1) {
      return undefined;
    }

    const delayMs = Math.round(1350 / speed);
    const id = setTimeout(() => {
      const nextIdx = Math.min(stepIndex + 1, trace.steps.length - 1);
      setStepIndex(nextIdx);
      if (nextIdx >= trace.steps.length - 1) {
        setIsPlaying(false);
      }
    }, delayMs);
    return () => clearTimeout(id);
  }, [isPlaying, stepIndex, trace, speed]);

  // Cleanup timers and speech on unmount
  useEffect(() => () => {
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    stopSpeaking();
  }, []);

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
      } else {
        speakText('Voice guidance enabled.', { enabled: true, voiceURI });
      }
      return next;
    });
  }, [voiceURI]);

  const recordHistory = useCallback((operation, summary, success) => {
    setHistory((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        seq: prev.length + 1,
        operation,
        summary,
        success,
        time: formatTime(),
      },
      ...prev,
    ]);
  }, []);

  const applyOperationResult = useCallback(
    (result, { autoPlay = true } = {}) => {
      const nextSnap = listRef.current.snapshot();
      const nextIntegrity = listRef.current.verifyIntegrity();
      setSnapshot(nextSnap);
      setIntegrity(nextIntegrity);
      setTrace(result);

      if (activeSection === 'learning' && result.steps && result.steps.length > 0) {
        setStepIndex(0);
        setIsPlaying(autoPlay && result.steps.length > 1);
      } else {
        setStepIndex(Math.max(0, (result.steps?.length || 1) - 1));
        setIsPlaying(false);
        if (voiceEnabled && result.message) {
          speakText(result.message, { enabled: true, voiceURI });
        }
      }

      setNotification({
        type: result.success ? 'success' : 'error',
        title: result.operation,
        message: result.message,
      });

      let historySummary = result.success ? 'Successful' : result.message;
      if (result.operation.startsWith('SEARCH(')) {
        historySummary = result.success ? `Found at position ${result.index}` : 'Not found (-1)';
      } else if (result.operation.startsWith('GET(')) {
        historySummary = result.success ? `Element: ${result.value}` : result.message;
      } else if (result.operation === 'DISPLAY()') {
        historySummary = result.message;
      }
      recordHistory(result.operation, historySummary, result.success);
    },
    [activeSection, recordHistory, voiceEnabled, voiceURI]
  );

  const handleInsert = useCallback((value) => {
    applyOperationResult(listRef.current.insert(value));
  }, [applyOperationResult]);

  const handleDelete = useCallback((value) => {
    applyOperationResult(listRef.current.delete(value));
  }, [applyOperationResult]);

  const handleSearch = useCallback((value) => {
    applyOperationResult(listRef.current.search(value));
  }, [applyOperationResult]);

  const handleGet = useCallback((index) => {
    applyOperationResult(listRef.current.get(index));
  }, [applyOperationResult]);

  const handleDisplay = useCallback(() => {
    applyOperationResult(listRef.current.display(), { autoPlay: false });
  }, [applyOperationResult]);

  const handleReset = useCallback(() => {
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    setIsDemoScriptRunning(false);
    setIsPlaying(false);
    stopSpeaking();
    const snap = listRef.current.reset(listRef.current.capacity);
    setSnapshot(snap);
    setIntegrity(listRef.current.verifyIntegrity());
    setTrace(null);
    setStepIndex(0);
    setNotification({
      type: 'success',
      title: 'RESET()',
      message: `Cleared all nodes. Capacity remains K = ${snap.capacity}.`,
    });
    recordHistory('RESET()', 'List cleared', true);
  }, [recordHistory]);

  const handleChangeCapacity = useCallback(
    (newK) => {
      const snap = listRef.current.setCapacityPreserveOrder(newK);
      setSnapshot(snap);
      setIntegrity(listRef.current.verifyIntegrity());
      setTrace(null);
      setStepIndex(0);
      setIsPlaying(false);
      const msg = `Updated node capacity to K = ${newK} while preserving ${snap.totalElements} element(s).`;
      setNotification({
        type: 'success',
        title: `CAPACITY(K=${newK})`,
        message: msg,
      });
      if (voiceEnabled) speakText(msg, { enabled: true, voiceURI });
      recordHistory(`CAPACITY(${newK})`, `Re-chunked into ${snap.nodeCount} node(s)`, true);
    },
    [recordHistory, voiceEnabled, voiceURI]
  );

  const handleGenerateRandom = useCallback(() => {
    const currentK = listRef.current.capacity;
    listRef.current.reset(currentK);
    const count = Math.min(10, Math.max(5, currentK + 3));
    const vals = [];
    for (let i = 0; i < count; i += 1) {
      const val = Math.floor(Math.random() * 90) + 10;
      vals.push(val);
      listRef.current.insert(val);
    }
    const snap = listRef.current.snapshot();
    setSnapshot(snap);
    setIntegrity(listRef.current.verifyIntegrity());
    setTrace(null);
    setStepIndex(0);
    setIsPlaying(false);
    const msg = `Generated ${count} random integers [${vals.join(', ')}] across ${snap.nodeCount} node(s).`;
    setNotification({
      type: 'success',
      title: 'RANDOM DATA',
      message: msg,
    });
    if (voiceEnabled) speakText(msg, { enabled: true, voiceURI });
    recordHistory('RANDOM()', `Inserted [${vals.join(', ')}]`, true);
  }, [recordHistory, voiceEnabled, voiceURI]);

  const runScriptedSequence = useCallback(
    (actions, targetSection = null) => {
      if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
      if (targetSection) {
        setActiveSection(targetSection);
        if (targetSection === 'learning' || targetSection === 'demo') {
          setMode(targetSection);
        }
      } else if (!['visualizer', 'learning', 'demo'].includes(activeSection)) {
        setActiveSection('learning');
        setMode('learning');
      }

      listRef.current.reset(4);
      setSnapshot(listRef.current.snapshot());
      setIntegrity(listRef.current.verifyIntegrity());
      setTrace(null);
      setStepIndex(0);
      setIsPlaying(false);
      setIsDemoScriptRunning(true);

      let idx = 0;
      const runNext = () => {
        if (idx >= actions.length) {
          setIsDemoScriptRunning(false);
          return;
        }
        const act = actions[idx];
        idx += 1;

        let res;
        if (act.type === 'insert') res = listRef.current.insert(act.value);
        else if (act.type === 'delete') res = listRef.current.delete(act.value);
        else if (act.type === 'search') res = listRef.current.search(act.value);
        else if (act.type === 'get') res = listRef.current.get(act.value);

        if (res) {
          const snap = listRef.current.snapshot();
          setSnapshot(snap);
          setIntegrity(listRef.current.verifyIntegrity());
          setTrace(res);
          setStepIndex(Math.max(0, (res.steps?.length || 1) - 1));
          setIsPlaying(false);

          setNotification({
            type: res.success ? 'success' : 'error',
            title: res.operation,
            message: res.message,
          });

          if (voiceEnabled && res.message) {
            speakText(res.message, { enabled: true, voiceURI });
          }

          let summary = res.success ? 'Successful' : res.message;
          if (act.type === 'search') summary = res.success ? `Found at position ${res.index}` : 'Not found (-1)';
          if (act.type === 'get') summary = res.success ? `Element: ${res.value}` : res.message;
          recordHistory(res.operation, summary, res.success);
        }

        const stepDelay = Math.round(900 / speed);
        demoTimerRef.current = setTimeout(runNext, stepDelay);
      };

      runNext();
    },
    [activeSection, recordHistory, speed, voiceEnabled, voiceURI]
  );

  const handleRunSampleInsertSearch = useCallback(() => {
    runScriptedSequence([
      { type: 'insert', value: 10 },
      { type: 'insert', value: 20 },
      { type: 'insert', value: 30 },
      { type: 'insert', value: 40 },
      { type: 'insert', value: 50 },
      { type: 'insert', value: 60 },
      { type: 'search', value: 30 },
      { type: 'get', value: 2 },
    ]);
  }, [runScriptedSequence]);

  const handleRunSampleDeleteMerge = useCallback(() => {
    runScriptedSequence([
      { type: 'insert', value: 10 },
      { type: 'insert', value: 20 },
      { type: 'insert', value: 30 },
      { type: 'insert', value: 40 },
      { type: 'insert', value: 50 },
      { type: 'delete', value: 20 },
    ]);
  }, [runScriptedSequence]);

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <DashboardView
            snapshot={snapshot}
            integrity={integrity}
            onOpenLearning={() => {
              setMode('learning');
              setActiveSection('learning');
            }}
            onOpenDemo={() => {
              setMode('demo');
              setActiveSection('demo');
            }}
            onOpenVisualizer={() => setActiveSection('visualizer')}
            onOpenNodeStructure={() => setActiveSection('node-structure')}
            onRunSampleInsertSearch={() => runScriptedSequence(
              [
                { type: 'insert', value: 10 },
                { type: 'insert', value: 20 },
                { type: 'insert', value: 30 },
                { type: 'insert', value: 40 },
                { type: 'insert', value: 50 },
                { type: 'insert', value: 60 },
                { type: 'search', value: 30 },
                { type: 'get', value: 2 },
              ],
              'learning'
            )}
            onRunSampleDeleteMerge={() => runScriptedSequence(
              [
                { type: 'insert', value: 10 },
                { type: 'insert', value: 20 },
                { type: 'insert', value: 30 },
                { type: 'insert', value: 40 },
                { type: 'insert', value: 50 },
                { type: 'delete', value: 20 },
              ],
              'learning'
            )}
            onGenerateRandom={() => {
              handleGenerateRandom();
              setActiveSection('visualizer');
            }}
          />
        );
      case 'visualizer':
        return (
          <VisualizerView
            snapshot={snapshot}
            trace={trace}
            notification={notification}
            isDemoScriptRunning={isDemoScriptRunning}
            voiceEnabled={voiceEnabled}
            voiceURI={voiceURI}
            onToggleVoice={handleToggleVoice}
            onVoiceChange={setVoiceURI}
            onInsert={handleInsert}
            onDelete={handleDelete}
            onSearch={handleSearch}
            onGet={handleGet}
            onDisplay={handleDisplay}
            onReset={handleReset}
            onGenerateRandom={handleGenerateRandom}
            onChangeCapacity={handleChangeCapacity}
            onRunSampleInsertSearch={handleRunSampleInsertSearch}
          />
        );
      case 'learning':
        return (
          <LearningModeView
            snapshot={snapshot}
            trace={trace}
            stepIndex={stepIndex}
            isPlaying={isPlaying}
            speed={speed}
            notification={notification}
            history={history}
            isDemoScriptRunning={isDemoScriptRunning}
            voiceEnabled={voiceEnabled}
            voiceURI={voiceURI}
            onToggleVoice={handleToggleVoice}
            onVoiceChange={setVoiceURI}
            onInsert={handleInsert}
            onDelete={handleDelete}
            onSearch={handleSearch}
            onGet={handleGet}
            onDisplay={handleDisplay}
            onReset={handleReset}
            onGenerateRandom={handleGenerateRandom}
            onChangeCapacity={handleChangeCapacity}
            onPrevStep={() => {
              setIsPlaying(false);
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            onNextStep={() => {
              setIsPlaying(false);
              setStepIndex((i) => Math.min((trace?.steps?.length || 1) - 1, i + 1));
            }}
            onTogglePlay={() => {
              if (!trace?.steps?.length) return;
              if (stepIndex >= trace.steps.length - 1) {
                setStepIndex(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            onRestartStep={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            onSelectStep={(idx) => {
              setIsPlaying(false);
              setStepIndex(idx);
            }}
            onSpeedChange={setSpeed}
            onClearHistory={() => setHistory([])}
            onClearTrace={() => {
              setIsPlaying(false);
              setTrace(null);
              setStepIndex(0);
              setNotification(null);
            }}
            onRunSampleInsertSearch={handleRunSampleInsertSearch}
            onRunSampleDeleteMerge={handleRunSampleDeleteMerge}
          />
        );
      case 'demo':
        return (
          <DemoModeView
            snapshot={snapshot}
            trace={trace}
            notification={notification}
            history={history}
            isDemoScriptRunning={isDemoScriptRunning}
            voiceEnabled={voiceEnabled}
            voiceURI={voiceURI}
            onToggleVoice={handleToggleVoice}
            onVoiceChange={setVoiceURI}
            onInsert={handleInsert}
            onDelete={handleDelete}
            onSearch={handleSearch}
            onGet={handleGet}
            onDisplay={handleDisplay}
            onReset={handleReset}
            onGenerateRandom={handleGenerateRandom}
            onChangeCapacity={handleChangeCapacity}
            onClearHistory={() => setHistory([])}
            onRunSampleInsertSearch={handleRunSampleInsertSearch}
          />
        );
      case 'node-structure':
        return <NodeStructureView />;
      case 'algorithms':
        return <AlgorithmsView />;
      case 'complexity':
        return <ComplexityView />;
      case 'comparison':
        return <ComparisonView />;
      case 'about':
        return <AboutView />;
      default:
        return null;
    }
  };

  return (
    <Layout
      activeSection={activeSection}
      onNavigate={setActiveSection}
      mode={mode}
      onModeChange={setMode}
      theme={theme}
      onThemeChange={setTheme}
      snapshot={snapshot}
      integrity={integrity}
    >
      {renderSection()}
    </Layout>
  );
}
