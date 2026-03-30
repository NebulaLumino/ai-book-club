'use client';

import { useState } from 'react';

export default function BookClubPage() {
  const [bookTitle, setBookTitle] = useState('');
  const [level, setLevel] = useState('General Adult');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert book club facilitator and literary analyst. Generate a comprehensive book club discussion guide.

**Book Title:** ${bookTitle}
**Reader Level:** ${level}

Generate:

## Book Club Discussion Guide: ${bookTitle}

### About This Book
[Brief overview — genre, setting, brief non-spoiler synopsis, why it's worth reading]

### Discussion Meeting Structure
**Approximate time:** 90-120 minutes
- Welcome & snacks (10 min)
- General impressions round (15 min)
- Thematic discussion (40 min)
- Character deep-dive (25 min)
- Personal connections (15 min)
- Wrap-up & next book vote (10 min)

### Discussion Questions

**Opening (No Spoilers):**
1. What were your first impressions of the book?
2. Did the opening hook you? Why or why not?

**Plot & Structure:**
3. [Plot-related question — no spoilers beyond midpoint]
4. How did you feel about the pacing?

**Character Analysis:**
5. Who was your favorite character and why?
6. [Character-specific question]
7. Did any characters remind you of yourself or someone you know?

**Thematic Discussion:**
8. [Thematic question relevant to the book's major themes]
9. What do you think the author was trying to say about [theme]?
10. How does this book reflect or challenge your worldview?

**Going Deeper (Spoilers Allowed):**
11. How did you feel about the ending?
12. What scene or moment stood out most to you?

### Thematic Analysis
- **Primary Theme:** [Main theme]
- **Secondary Themes:** [Supporting themes]
- **Symbolism:** [Key symbols and their meanings]

### Writing Style Notes
[What to notice about the author's craft — prose style, narrative structure, imagery]

### Related Book Recommendations
1. **Title** — [Why it pairs well]
2. **Title** — [Why it pairs well]
3. **Title** — [Why it pairs well]

### Further Reading
[Author biography, interviews, or related essays]

Format everything in clean markdown.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">📚</div>
          <h1 className="text-4xl font-bold text-sky-400 mb-2">Book Club Discussion Guide</h1>
          <p className="text-gray-400">Generate discussion questions and thematic analysis for any book</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Book Title</label>
            <input
              type="text"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="e.g., The Midnight Library, Project Hail Mary, Educated"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Reader Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500 transition"
            >
              <option value="Young Adult">Young Adult</option>
              <option value="General Adult">General Adult</option>
              <option value="Advanced/Literary">Advanced/Literary</option>
              <option value="Family Book Club">Family Book Club</option>
              <option value="High School Class">High School Class</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Generating Guide...' : 'Generate Discussion Guide'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-sky-400 mb-4">Discussion Guide</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
