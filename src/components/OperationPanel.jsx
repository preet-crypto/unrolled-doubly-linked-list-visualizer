import React, { useState } from 'react';
import {
  PlusCircle,
  Trash2,
  Search,
  Crosshair,
  ListTree,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  AlertTriangle,
} from 'lucide-react';

const TABS = [
  { id: 'insert', label: 'Insert', icon: PlusCircle },
  { id: 'delete', label: 'Delete', icon: Trash2 },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'get', label: 'Get', icon: Crosshair },
];

export default function OperationPanel({
  capacity,
  onInsert,
  onDelete,
  onSearch,
  onGet,
  onDisplay,
  onReset,
  onGenerateRandom,
  onChangeCapacity,
  disabled = false,
  compact = false,
}) {
  const [activeTab, setActiveTab] = useState('insert');
  const [inputValue, setInputValue] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [inputError, setInputError] = useState('');

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setInputValue('');
    setInputError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || !/^-?\d+$/.test(trimmed)) {
      setInputError(`Enter a valid integer for ${activeTab.toUpperCase()}.`);
      return;
    }
    const num = Number.parseInt(trimmed, 10);
    if (!Number.isSafeInteger(num)) {
      setInputError('Integer is out of safe range.');
      return;
    }
    setInputError('');

    if (activeTab === 'insert') {
      onInsert(num);
      setInputValue('');
    } else if (activeTab === 'delete') {
      onDelete(num);
      setInputValue('');
    } else if (activeTab === 'search') {
      onSearch(num);
    } else if (activeTab === 'get') {
      onGet(num);
    }
  };

  const tabMeta = {
    insert: {
      heading: 'Insert Integer',
      desc: 'Appends value preserving order; splits the tail node automatically when full.',
      label: 'Integer Value',
      placeholder: 'e.g., 25',
      cta: 'Insert into List',
      btnBg: 'var(--accent)',
      btnText: '#ffffff',
    },
    delete: {
      heading: 'Delete Value',
      desc: 'Removes first occurrence, shifts array slots, and merges or redistributes if needed.',
      label: 'Value to Delete',
      placeholder: 'e.g., 20',
      cta: 'Delete First Match',
      btnBg: 'var(--danger)',
      btnText: '#ffffff',
    },
    search: {
      heading: 'Search Value',
      desc: 'Scans nodes sequentially and returns the zero-based global position (-1 if missing).',
      label: 'Value to Find',
      placeholder: 'e.g., 30',
      cta: 'Search List',
      btnBg: 'var(--success)',
      btnText: '#ffffff',
    },
    get: {
      heading: 'Get Element by Index',
      desc: 'Jumps across nodes by size and retrieves the value at the zero-based global index.',
      label: 'Global Index (0-based)',
      placeholder: 'e.g., 2',
      cta: 'Get Element',
      btnBg: 'var(--purple)',
      btnText: '#ffffff',
    },
  }[activeTab];

  return (
    <aside className="theme-card p-4 sm:p-5 flex flex-col gap-4">
      {/* Segmented 4-Operation Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTabChange(t.id)}
              className="py-2 px-1 rounded-lg text-xs font-semibold transition-all cursor-pointer text-center"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'transparent',
                color: active ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: active ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Focused Single-Operation Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <h3 className="text-base font-bold">{tabMeta.heading}</h3>
          <p className="text-xs leading-relaxed mt-1" style={{ color: 'var(--text-muted)' }}>
            {tabMeta.desc}
          </p>
        </div>

        <div>
          <label htmlFor="op-value-input" className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
            {tabMeta.label}
          </label>
          <input
            id="op-value-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            value={inputValue}
            disabled={disabled}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={tabMeta.placeholder}
            className="theme-input w-full px-3.5 py-2.5 text-sm font-mono"
          />
        </div>

        {inputError && (
          <div
            className="px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2"
            style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{inputError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={disabled}
          className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold cursor-pointer touch-btn transition-opacity disabled:opacity-50"
          style={{ backgroundColor: tabMeta.btnBg, color: tabMeta.btnText }}
        >
          {tabMeta.cta}
        </button>
      </form>

      {/* Capacity & Utility Actions */}
      {!compact && (
        <div className="pt-3 border-t space-y-3" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="capacity-select" className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Node Capacity K</span>
            </label>
            <select
              id="capacity-select"
              value={capacity}
              disabled={disabled}
              onChange={(e) => onChangeCapacity(Number(e.target.value))}
              className="theme-input px-2.5 py-1.5 text-xs font-mono font-bold cursor-pointer"
            >
              {[2, 3, 4, 5, 6, 7, 8].map((k) => (
                <option key={k} value={k}>
                  K = {k}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onDisplay}
              disabled={disabled}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer touch-btn disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <ListTree className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>Display</span>
            </button>

            <button
              type="button"
              onClick={onGenerateRandom}
              disabled={disabled}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer touch-btn disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>Random</span>
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={disabled}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer touch-btn disabled:opacity-50"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'var(--border-color)',
                color: 'var(--danger)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset List</span>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl" style={{ backgroundColor: 'var(--danger-soft)' }}>
              <span className="text-xs font-semibold" style={{ color: 'var(--danger)' }}>Clear list?</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--danger)' }}
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
