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
}) {
  const [insertVal, setInsertVal] = useState('');
  const [deleteVal, setDeleteVal] = useState('');
  const [searchVal, setSearchVal] = useState('');
  const [getIndexVal, setGetIndexVal] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [inputError, setInputError] = useState('');

  const parseIntStrict = (raw, label) => {
    const trimmed = raw.trim();
    if (!trimmed || !/^-?\d+$/.test(trimmed)) {
      setInputError(`Please enter a valid integer for ${label}.`);
      return null;
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (!Number.isSafeInteger(parsed)) {
      setInputError(`${label} integer is out of safe range.`);
      return null;
    }
    setInputError('');
    return parsed;
  };

  const handleInsertSubmit = (e) => {
    e.preventDefault();
    const num = parseIntStrict(insertVal, 'INSERT');
    if (num === null) return;
    onInsert(num);
    setInsertVal('');
  };

  const handleDeleteSubmit = (e) => {
    e.preventDefault();
    const num = parseIntStrict(deleteVal, 'DELETE');
    if (num === null) return;
    onDelete(num);
    setDeleteVal('');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const num = parseIntStrict(searchVal, 'SEARCH');
    if (num === null) return;
    onSearch(num);
  };

  const handleGetSubmit = (e) => {
    e.preventDefault();
    const num = parseIntStrict(getIndexVal, 'GET index');
    if (num === null) return;
    onGet(num);
  };

  return (
    <section className="theme-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold">Operation Control Panel</h2>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Execute real-time operations on the Unrolled Doubly Linked List
          </p>
        </div>

        {/* Capacity K Selector */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          <label htmlFor="capacity-select" className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Node Capacity K:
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
      </div>

      {inputError && (
        <div
          className="mb-4 px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2"
          style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{inputError}</span>
        </div>
      )}

      {/* 4 Core Operations Grid (Aligned equal-width buttons on sm+) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {/* INSERT */}
        <form onSubmit={handleInsertSubmit} className="theme-elevated p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={insertVal}
            disabled={disabled}
            onChange={(e) => setInsertVal(e.target.value)}
            placeholder="Insert integer (e.g. 25)"
            aria-label="Insert integer value"
            className="theme-input flex-1 px-3 py-2 text-sm font-mono min-w-0"
          />
          <button
            type="submit"
            disabled={disabled}
            title="Insert integer while preserving order"
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 sm:w-28 rounded-xl text-sm font-semibold text-white cursor-pointer touch-btn shrink-0 disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <PlusCircle className="w-4 h-4 shrink-0" />
            <span>Insert</span>
          </button>
        </form>

        {/* DELETE */}
        <form onSubmit={handleDeleteSubmit} className="theme-elevated p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={deleteVal}
            disabled={disabled}
            onChange={(e) => setDeleteVal(e.target.value)}
            placeholder="Delete integer value"
            aria-label="Delete integer value"
            className="theme-input flex-1 px-3 py-2 text-sm font-mono min-w-0"
          />
          <button
            type="submit"
            disabled={disabled}
            title="Delete first matching occurrence"
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 sm:w-28 rounded-xl text-sm font-semibold cursor-pointer touch-btn shrink-0 disabled:opacity-50"
            style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)', border: '1px solid var(--danger)' }}
          >
            <Trash2 className="w-4 h-4 shrink-0" />
            <span>Delete</span>
          </button>
        </form>

        {/* SEARCH */}
        <form onSubmit={handleSearchSubmit} className="theme-elevated p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={searchVal}
            disabled={disabled}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search integer value"
            aria-label="Search integer value"
            className="theme-input flex-1 px-3 py-2 text-sm font-mono min-w-0"
          />
          <button
            type="submit"
            disabled={disabled}
            title="Find zero-based global position (-1 if missing)"
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 sm:w-28 rounded-xl text-sm font-semibold cursor-pointer touch-btn shrink-0 disabled:opacity-50"
            style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)', border: '1px solid var(--success)' }}
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Search</span>
          </button>
        </form>

        {/* GET */}
        <form onSubmit={handleGetSubmit} className="theme-elevated p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={getIndexVal}
            disabled={disabled}
            onChange={(e) => setGetIndexVal(e.target.value)}
            placeholder="Get by index (0..N-1)"
            aria-label="Get element at global index"
            className="theme-input flex-1 px-3 py-2 text-sm font-mono min-w-0"
          />
          <button
            type="submit"
            disabled={disabled}
            title="Get element by zero-based global index"
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 sm:w-28 rounded-xl text-sm font-semibold cursor-pointer touch-btn shrink-0 disabled:opacity-50"
            style={{ backgroundColor: 'var(--purple-soft)', color: 'var(--purple)', border: '1px solid var(--purple)' }}
          >
            <Crosshair className="w-4 h-4 shrink-0" />
            <span>Get</span>
          </button>
        </form>
      </div>

      {/* Additional Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onDisplay}
          disabled={disabled}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer touch-btn disabled:opacity-50"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <ListTree className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span>Display List</span>
        </button>

        <button
          type="button"
          onClick={onGenerateRandom}
          disabled={disabled}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer touch-btn disabled:opacity-50"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <Shuffle className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span>Generate Random Data</span>
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            disabled={disabled}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer touch-btn disabled:opacity-50 sm:ml-auto"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--danger)',
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset List</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 sm:ml-auto">
            <span className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
              Confirm reset?
            </span>
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--danger)' }}
            >
              Yes, Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
