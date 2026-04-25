'use client';

const EARNINGS_DATA = {
  totalEarnings: '$12,450',
  thisMonth: '$2,180',
  pendingPayout: '$890',
  totalStudents: 342,
};

const RECENT_TRANSACTIONS = [
  { id: '1', course: 'Advanced Machine Learning', amount: '$49.99', date: 'Oct 20, 2025', students: 3 },
  { id: '2', course: 'Data Visualization Mastery', amount: '$29.99', date: 'Oct 19, 2025', students: 5 },
  { id: '3', course: 'Neural Networks Deep Dive', amount: '$59.99', date: 'Oct 18, 2025', students: 2 },
  { id: '4', course: 'Python for ML Engineers', amount: '$39.99', date: 'Oct 17, 2025', students: 4 },
];

export default function EarningsPage() {
  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-['Sora'] font-bold text-white">Earnings</h1>
          <p className="text-on-surface-variant text-sm mt-1">Track your revenue and payouts</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#F97316] text-white hover:shadow-[0_8px_32px_-8px_rgba(249,115,22,0.4)] transition-all active:scale-95">
          <span className="material-symbols-outlined text-lg">account_balance</span>
          Withdraw
        </button>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Earnings', value: EARNINGS_DATA.totalEarnings, icon: 'payments', color: '#F97316' },
          { label: 'This Month', value: EARNINGS_DATA.thisMonth, icon: 'calendar_today', color: '#22c55e' },
          { label: 'Pending Payout', value: EARNINGS_DATA.pendingPayout, icon: 'schedule', color: '#eab308' },
          { label: 'Total Students', value: EARNINGS_DATA.totalStudents.toString(), icon: 'group', color: '#7C3AED' },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-5">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: `${stat.color}12` }}
            >
              <span className="material-symbols-outlined text-xl" style={{ color: stat.color }}>{stat.icon}</span>
            </span>
            <p className="text-2xl font-['Sora'] font-bold text-white">{stat.value}</p>
            <p className="text-xs text-on-surface-variant mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/15 overflow-hidden">
        <div className="p-5 border-b border-outline-variant/10">
          <h2 className="text-lg font-['Sora'] font-semibold text-white">Recent Transactions</h2>
        </div>
        <div className="divide-y divide-outline-variant/10">
          {RECENT_TRANSACTIONS.map((tx) => (
            <div key={tx.id} className="px-5 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F97316]/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#F97316] text-lg">school</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-on-surface">{tx.course}</p>
                  <p className="text-xs text-on-surface-variant">{tx.date} · {tx.students} students</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-green-400">+{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
