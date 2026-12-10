// Token and Cost calculation utility for Kids Podcast PWA

export const PRICING = {
  text: {
    "gemini-4-hydrogen": { in: 1.50, out: 7.50 },
    "gemini-4-neon": { in: 3.00, out: 15.00 }
  },
  tts: {
    "gemini-3.8-flash-tts": { in: 0.50, out: 9.00 }
  }
};

export function calculateCost({
  tokensInText = 0,
  tokensOutText = 0,
  textModel = "gemini-4-hydrogen",
  audioDurationSeconds = 0,
  ttsModel = "gemini-3.8-flash-tts",
  audioInTokens = null,
  audioOutTokens = null,
  isBatch = false
}) {
  const textRates = PRICING.text[textModel] || PRICING.text["gemini-4-hydrogen"];
  const ttsRates = PRICING.tts[ttsModel] || PRICING.tts["gemini-3.8-flash-tts"];
  const batchDiscount = isBatch ? 0.5 : 1.0;

  // 1. Script generation cost
  const scriptCost = (tokensInText * textRates.in + tokensOutText * textRates.out) / 1_000_000;

  // 2. Audio TTS cost (Batch receives 50% discount)
  const audioIn = audioInTokens !== null ? audioInTokens : tokensOutText;
  const audioOut = audioOutTokens !== null ? audioOutTokens : Math.round(audioDurationSeconds * 25);

  const audioCost = ((audioIn * ttsRates.in + audioOut * ttsRates.out) / 1_000_000) * batchDiscount;

  return {
    scriptCost,
    audioCost,
    totalCost: scriptCost + audioCost,
    audioInTokens: audioIn,
    audioOutTokens: audioOut,
    isBatch
  };
}
