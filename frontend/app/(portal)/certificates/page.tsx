'use client';

const CERTIFICATES = [
  {
    id: '1',
    course: 'Introduction to Machine Learning',
    issueDate: 'Sep 15, 2025',
    credentialId: 'SN-ML-2025-0847',
    instructor: 'Dr. Alan Turing',
  },
  {
    id: '2',
    course: 'Web Development Masterclass',
    issueDate: 'Aug 22, 2025',
    credentialId: 'SN-WD-2025-0412',
    instructor: 'Sarah Jenkins',
  },
  {
    id: '3',
    course: 'Python for Data Science',
    issueDate: 'Jul 10, 2025',
    credentialId: 'SN-PY-2025-0195',
    instructor: 'Michael Chen',
  },
];

export default function CertificatesPage() {
  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-['Sora'] font-bold text-white">Certificates</h1>
        <p className="text-on-surface-variant text-sm mt-1">Your earned credentials and achievements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="bg-surface-container-low rounded-2xl border border-outline-variant/15 hover:border-primary/30 transition-all hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(45,212,191,0.2)] overflow-hidden group"
          >
            {/* Certificate visual header */}
            <div className="h-28 bg-gradient-to-br from-primary/20 via-primary-container/10 to-transparent relative flex items-center justify-center">
              <span
                className="material-symbols-outlined text-5xl text-primary/40 group-hover:text-primary/60 transition-colors"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                workspace_premium
              </span>
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold tracking-wide border border-primary/20">
                VERIFIED
              </div>
            </div>

            <div className="p-5 space-y-3">
              <h3 className="font-['Sora'] font-semibold text-white text-base line-clamp-2">
                {cert.course}
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">person</span>
                  {cert.instructor}
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {cert.issueDate}
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant font-mono">
                  <span className="material-symbols-outlined text-sm">tag</span>
                  {cert.credentialId}
                </div>
              </div>
              <button className="w-full mt-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-lg">download</span>
                Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
