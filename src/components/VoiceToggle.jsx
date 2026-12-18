import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getEnglishVoices, pickClearestVoice } from '../utils/voiceNarrator';

export default function VoiceToggle({
  enabled,
  onToggle,
  voiceURI,
  onVoiceChange,
  compact = false,
}) {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    const refresh = () => {
      const enVoices = getEnglishVoices();
      setVoices(enVoices);
    };
    refresh();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', refresh);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', refresh);
    }
    return undefined;
  }, []);

  const currentVoice = pickClearestVoice(voiceURI);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        type="button"
        onClick={onToggle}
        title={enabled ? 'Mute voice explanation' : 'Enable clear English voice explanation'}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors"
        style={{
          backgroundColor: enabled ? 'var(--accent-soft)' : 'var(--bg-elevated)',
          borderColor: enabled ? 'var(--accent)' : 'var(--border-color)',
          color: enabled ? 'var(--accent-text)' : 'var(--text-secondary)',
        }}
      >
        {enabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        <span>{enabled ? 'Voice On' : 'Voice Off'}</span>
      </button>

      {enabled && !compact && voices.length > 1 && (
        <select
          aria-label="Select English voice"
          value={currentVoice?.voiceURI || ''}
          onChange={(e) => onVoiceChange(e.target.value)}
          className="theme-input px-2 py-1 text-[11px] max-w-[165px] truncate cursor-pointer"
          title="Choose clearest English voice"
        >
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name.replace(/Microsoft |Google /g, '')} ({v.lang})
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
