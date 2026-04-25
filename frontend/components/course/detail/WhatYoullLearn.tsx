interface WhatYoullLearnProps {
  description: string;
}

// Splits description into bullet points by sentence or line break
// For seed data, this extracts meaningful points from the description
function extractLearningPoints(description: string): string[] {
  // Split on period+space or newline, filter short fragments
  const points = description
    .split(/[.\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  // Return max 8 points, padded to even number for 2-col grid
  const result = points.slice(0, 8);
  if (result.length % 2 !== 0 && result.length < 8) {
    // no padding needed — just return as-is
  }
  return result;
}

export default function WhatYoullLearn({ description }: WhatYoullLearnProps) {
  const points = extractLearningPoints(description);
  if (points.length === 0) return null;

  return (
    <section className="bg-surface-container-low rounded-2xl p-6 md:p-8 relative overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>

      <h2 className="text-2xl font-semibold font-headline text-on-surface mb-6 tracking-tight">What you'll learn</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-surface-container-lowest/50 hover:bg-surface-container-lowest transition-colors border border-outline-variant/5 hover:border-outline-variant/15">
            <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="2 6 5 9 10 3"/>
              </svg>
            </span>
            <span className="text-[15px] font-body text-on-surface-variant leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
