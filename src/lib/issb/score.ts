export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** A simple writing checklist for practice only; it does not assess personality or ISSB suitability. */
export function scoreWat(sentence: string, stimulus: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const text = sentence.trim();
  const words = wordCount(text);
  let score = 0;
  if (words >= 4 && words <= 18) score += 35;
  else if (words >= 3 && words <= 24) {
    score += 22;
    notes.push("Keep the response focused on one complete thought.");
  } else notes.push("Write one clear sentence with a complete meaning.");
  if (stimulus.trim() && text.toLowerCase().includes(stimulus.trim().toLowerCase())) score += 20;
  else notes.push("Make the connection to the given word clear.");
  if (/[.!?]$/.test(text)) score += 15;
  else notes.push("Finish with appropriate punctuation.");
  if (/\b(i|we|team|group|learn|plan|help|share|organise|organize|improve|support|solve|prepare)\b/i.test(text)) score += 20;
  else notes.push("Use a clear subject or action so the meaning is easy to follow.");
  if (/[a-z]{3,}/i.test(text)) score += 10;
  else notes.push("Use a complete phrase rather than isolated words.");
  return { score: Math.min(100, score), notes };
}

export function scoreStory(text: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const words = wordCount(text);
  let score = 0;
  if (words >= 70 && words <= 180) score += 30;
  else if (words >= 40) score += 20;
  else notes.push("Add enough context for the reader to understand the situation.");
  if (/\b(i|we|decided|planned|organised|organized|helped|led|prepared|checked|supported|team)\b/i.test(text)) score += 20;
  else notes.push("Make the main person's action clear.");
  if (/\b(first|before|earlier|then|after|later|finally|next|eventually)\b/i.test(text)) score += 20;
  else notes.push("Use a clear sequence from the situation to the outcome.");
  if (/\b(team|group|together|class|community|colleague|student|teacher)\b/i.test(text)) score += 15;
  else notes.push("Explain how people communicate or work together when relevant.");
  if (/[.!?]$/.test(text.trim())) score += 10;
  else notes.push("Finish with a clear concluding sentence.");
  if (/\b(because|so that|therefore|as a result|which helped)\b/i.test(text)) score += 5;
  else notes.push("Explain why an action was useful, where relevant.");
  return { score: Math.min(100, score), notes };
}

export function scoreSrt(text: string): { score: number; notes: string[] } {
  const notes: string[] = [];
  const words = wordCount(text);
  let score = 0;
  if (words >= 5 && words <= 30) score += 35;
  else notes.push("Use one concise, complete response.");
  if (/\b(i|we|check|ask|inform|help|report|organise|organize|share|plan|contact|review|correct|confirm)\b/i.test(text)) score += 30;
  else notes.push("State a practical first step.");
  if (/\b(then|next|after|later|finally|follow|review)\b/i.test(text)) score += 20;
  else notes.push("Add the next step if the situation needs one.");
  if (/[.!?]$/.test(text.trim())) score += 15;
  else notes.push("Use appropriate punctuation.");
  return { score: Math.min(100, score), notes };
}
