'use client';



export default function AdminDashboard() {


  const stats = [
    { label: 'Total Users', value: '142,809', icon: 'group', trend: '+12%', color: 'text-primary' },
    { label: 'Active Courses', value: '3,492', icon: 'school', trend: '+5%', color: 'text-primary' },
    { label: 'Monthly Revenue', value: '$842.5k', icon: 'payments', trend: '+24%', color: 'text-primary' },
  ];

  return (
    <div className="p-8 md:p-12 max-w-[1600px] mx-auto space-y-12">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-on-surface tracking-tight mb-2 font-display">Platform Overview</h1>
          <p className="text-on-surface-variant font-body text-lg">Real-time metrics and administrative controls.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-surface-container-low border border-outline-variant/15 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors">
            Generate Report
          </button>
          <button className="px-5 py-2.5 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl text-sm font-semibold shadow-[0_8px_16px_-4px_rgba(124,58,237,0.2)] hover:-translate-y-0.5 transition-all">
            System Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10 relative overflow-hidden group">
            <div className={`absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 transition-opacity`}>
               <span className="material-symbols-outlined text-[140px]">{stat.icon}</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className={`material-symbols-outlined ${stat.color} bg-primary/10 p-2 rounded-lg`}>{stat.icon}</span>
              <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-bold text-on-surface font-display">{stat.value}</h3>
              <span className={`text-sm font-bold ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-on-surface-variant/60'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Charts and Activity */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Platform Growth Placeholder */}
          <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-on-surface">Platform Growth</h3>
                <p className="text-sm text-on-surface-variant">User acquisition vs Course completion</p>
              </div>
              <button className="text-primary hover:text-primary-container text-sm font-semibold">View Detailed</button>
            </div>
            <div className="h-64 border border-dashed border-outline-variant/20 rounded-xl flex items-center justify-center bg-surface-container-lowest/50">
               <span className="text-on-surface-variant/50 font-medium">Chart Visualization Placeholder</span>
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10">
            <h3 className="text-xl font-bold text-on-surface mb-6">Live Activity</h3>
            <div className="space-y-6">
              {[
                { event: 'New course published: "UX Principles 101"', icon: 'publish', time: 'Just now', type: 'info' },
                { event: '500th student enrolled in Machine Learning Basics', icon: 'school', time: '2m ago', type: 'success' },
                { event: 'System Backup completed successfully', icon: 'cloud_done', time: '15m ago', type: 'success' },
                { event: 'Payout processing initiated for 142 instructors', icon: 'payments', time: '1h ago', type: 'info' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className={`p-2 rounded-lg mt-1 shrink-0 ${item.type === 'success' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-primary/10 text-primary'}`}>
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-on-surface font-medium group-hover:text-primary transition-colors">{item.event}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Pending Approvals */}
        <div className="space-y-8">
           <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold text-on-surface">Pending Approvals</h3>
               <span className="bg-orange-400/10 text-orange-400 px-2.5 py-1 rounded-full text-xs font-bold">2</span>
             </div>
             
             <div className="space-y-4">
                {[
                  { title: 'Advanced Data Structures', author: 'Dr. Sarah Chen' },
                  { title: 'React Native Mastery', author: 'Marcus Johnson' },
                ].map((course, i) => (
                  <div key={i} className="p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-colors cursor-pointer group">
                    <h4 className="font-semibold text-on-surface group-hover:text-primary transition-colors">{course.title}</h4>
                    <p className="text-xs text-on-surface-variant mt-1">by {course.author}</p>
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 py-2 text-xs font-bold bg-primary text-on-primary rounded-lg hover:bg-primary-container transition-colors">Approve</button>
                      <button className="flex-1 py-2 text-xs font-bold bg-surface-container text-on-surface rounded-lg hover:bg-surface-container-high transition-colors">Review</button>
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-6 py-3 text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors border border-outline-variant/10 rounded-xl hover:bg-surface-container">
                View All Requests
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
