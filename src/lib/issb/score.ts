export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Writing feedback scores structure and completeness only, not personality. */
export function scoreWat(sentence: string, stimulus: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const text = sentence.trim();
  const words = wordCount(text);
  let score = 0;
  if (words >= 4 && words <= 18) score += 40;
  else if (words >= 3 && words <= 24) {
    score += 24;
    notes.push("Keep the sentence focused; one complete thought is enough.");
  } else notes.push("Write one complete sentence with a clear meaning.");
  if (stimulus.trim() && text.toLowerCase().includes(stimulus.trim().toLowerCase())) score += 25;
  else notes.push("Connect your sentence clearly to the given word.");
  if (/[.!?]$/.test(text)) score += 15;
  else notes.push("Finish with appropriate punctuation.");
  if (words > 0 && /\b(i|we|main|hum|team|group|learn|plan|help|share|organise|organize)\b/i.test(text)) score += 20;
  else notes.push("Add a clear subject or action so the meaning is easy to follow.");
  return { score: Math.min(100, score), notes };
}

export function scoreStory(text: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const words = wordCount(text);
  let score = 0;
  if (words >= 70 && words <= 180) score += 30;
  else if (words >= 40) score += 20;
  else notes.push("Add enough context for the reader to understand the situation.");
  if (/\b(main|i|we|decided|organise|organised|organized|help|madad|lead|plan|team)\b/i.test(text)) score += 25;
  else notes.push("Make the main person's action clear.");
  if (/\b(pehle|earlier|before|ab|now|phir|then|akhir|finally|next)\b/i.test(text)) score += 20;
  else notes.push("Use a clear beginning, middle and outcome.");
  if (/\b(team|saathi|group|together|milkar|class|community)\b/i.test(text)) score += 15;
  else notes.push("Explain how people communicate or work together, when relevant.");
  if (/[.!?]$/.test(text.trim())) score += 10;
  else notes.push("Finish with a clear concluding sentence.");
  return { score: Math.min(100, score), notes };
}

export function scoreSrt(text: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const words = wordCount(text);
  let score = 0;
  if (words >= 5 && words <= 30) score += 40;
  else notes.push("Use one concise, complete response.");
  if (/\b(main|i|we|call|inform|help|lead|first|pehle|report|organise|organize|check|ask|share|plan)\b/i.test(text)) score += 30;
  else notes.push("State a practical first step.");
  if (/\b(then|phir|next|after|us ke baad|baad mein)\b/i.test(text)) score += 15;
  else notes.push("Add the next step if the situation needs one.");
  if (/[.!?]$/.test(text.trim())) score += 15;
  else notes.push("Use appropriate punctuation.");
  return { score: Math.min(100, score), notes };
}
