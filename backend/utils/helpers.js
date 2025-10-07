function countWords(text) {
  if (!text) return 0;
  const clean = text.replace(/<[^>]*>/g, " ");
  return clean.trim().split(/\s+/).length;
}

function countSentences(text) {
  if (!text) return 0;
  const clean = text.replace(/<[^>]*>/g, " ");
  const sentences = clean
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return sentences.length;
}

function countParagraphs(text) {
  if (!text) return 0;
  const clean = text.replace(/<\/?p[^>]*>/gi, "\n");
  const paragraphs = clean
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  return paragraphs.length;
}

function averageSentenceLength(text) {
  const sentences = text
    .split(/[\.\?!]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (sentences.length === 0) return 0;

  const totalWords = sentences.reduce((acc, s) => {
    return acc + s.split(/\s+/).filter((w) => w.length > 0).length;
  }, 0);

  return Math.round(totalWords / sentences.length);
}

module.exports = {
  countWords,
  countSentences,
  countParagraphs,
  averageSentenceLength,
};
