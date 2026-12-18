/**
 * Clear, neutral-accent English Web Speech API narrator for Visualizer & Learning Mode.
 * Automatically cancels overlapping utterances and selects the clearest available English voice.
 */

const PREFERRED_VOICE_PATTERNS = [
  /microsoft aria/i,
  /microsoft jenny/i,
  /microsoft guy/i,
  /microsoft zira/i,
  /microsoft david/i,
  /google us english/i,
  /samantha/i,
  /alex/i,
  /daniel/i,
  /natural/i,
];

export function getEnglishVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  return all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
}

export function pickClearestVoice(preferredVoiceURI = '') {
  const voices = getEnglishVoices();
  if (voices.length === 0) return null;

  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const match = voices.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  const usVoice = voices.find((v) => v.lang.toLowerCase() === 'en-us');
  if (usVoice) return usVoice;

  const gbVoice = voices.find((v) => v.lang.toLowerCase() === 'en-gb');
  return gbVoice || voices[0];
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(text, { enabled = true, voiceURI = '', rate = 0.96 } = {}) {
  if (!enabled || !text) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/NULL/g, 'null')
      .replace(/⌈K\/2⌉/g, 'ceiling of K divided by 2')
      .replace(/⇄/g, 'linked to')
      .replace(/→/g, 'to')
      .replace(/≥/g, 'greater than or equal to')
      .replace(/≤/g, 'less than or equal to');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const chosen = pickClearestVoice(voiceURI);
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = rate;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on unsupported browsers
  }
}
