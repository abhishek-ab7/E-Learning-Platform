'use client';

import Image from 'next/image';


export default function InstructorCoursesView() {
  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl font-['Sora'] font-extrabold tracking-tight text-on-surface">
              My Courses
            </h2>
            <p className="text-on-surface-variant text-lg">
              Manage your curriculum and track student engagement.
            </p>
          </div>
          <button className="bg-gradient-to-br from-[#F97316] to-[#ea580c] text-white rounded-lg px-6 py-3 font-semibold shadow-[0_8px_32px_0_rgba(249,115,22,0.2)] hover:shadow-[0_8px_32px_0_rgba(249,115,22,0.4)] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 whitespace-nowrap">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              add_circle
            </span>
            Create New Course
          </button>
        </div>

        {/* Controls: Search & Filters */}
        <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/10">
          {/* Search */}
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">
              search
            </span>
            <input
              className="w-full bg-surface-container border-b-2 border-outline-variant focus:border-[#F97316] rounded-t-lg px-12 py-3 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-0 transition-colors font-body text-sm outline-none"
              placeholder="Search courses by title..."
              type="text"
            />
          </div>
          {/* Divider */}
          <div className="hidden md:block w-px h-8 bg-outline-variant/20 mx-2"></div>
          {/* Status Filters */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <button className="px-5 py-2 rounded-full bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/30 font-medium text-sm whitespace-nowrap transition-colors">
              All Courses (12)
            </button>
            <button className="px-5 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/20 font-medium text-sm whitespace-nowrap transition-colors">
              Published (8)
            </button>
            <button className="px-5 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/20 font-medium text-sm whitespace-nowrap transition-colors">
              Drafts (4)
            </button>
          </div>
          <div className="flex-1"></div>
          {/* View Toggle */}
          <div className="hidden lg:flex bg-surface-container rounded-lg p-1 border border-outline-variant/10">
            <button className="p-2 rounded-md bg-surface-container-high text-on-surface shadow-sm">
              <span className="material-symbols-outlined text-sm">
                grid_view
              </span>
            </button>
            <button className="p-2 rounded-md text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-sm">
                view_list
              </span>
            </button>
          </div>
        </div>

        {/* Bento Grid / Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* Course Card 1: Published */}
          <div className="group flex flex-col bg-surface-container-low rounded-2xl overflow-hidden relative border border-outline-variant/5 hover:border-outline-variant/20 transition-all duration-500 hover:shadow-[0_16px_64px_0_rgba(0,0,0,0.4)]">
            <div className="h-48 w-full relative overflow-hidden bg-surface-container-lowest">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGTOp0sEMCEpzqs9j-8v0WHmmA70lRPQQZ3Rzgcrai9dYls7NNwTPk9Qa-g-s8jhpSQLJ5oEDxL_lxNdn1KJq-kwZAUnj7VfAEnIFthzpkWEp1-6kcS4Woi4F7Z0txC4nM-ufQkeuS3DRXtW7uIGk3J-WhB2gNwQLIGp5IpKiAzTwTGqkEUYyV1XXV99mKmeVtvmP4zRsF8e1HnDSr5b6Y-vQiaqx3otxuE69EZ5tK5qHpVwy792vYRZUj5EbOI12ShjOeboHJK-s"
                alt="Advanced Data Structures Course Thumbnail"
                fill
                className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>{' '}
                  Published
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 relative -mt-6 bg-surface-container-low rounded-t-2xl">
              <h3 className="text-xl font-['Sora'] font-semibold text-on-surface leading-tight mb-2 group-hover:text-[#F97316] transition-colors line-clamp-2">
                Advanced Algorithmic Design & Analysis
              </h3>
              <div className="flex items-center gap-6 mt-4 mb-6 text-sm text-on-surface-variant font-body">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                    group
                  </span>
                  <span>
                    1,248 <span className="opacity-60 text-xs">Students</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-[#F97316]">
                    star
                  </span>
                  <span>
                    4.9 <span className="opacity-60 text-xs">(312)</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 ml-auto text-on-surface font-medium">
                  <span>$12.4k</span>
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-outline-variant/10">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-on-surface-variant hover:text-[#F97316] bg-surface-container hover:bg-[#F97316]/10 rounded-lg transition-colors border border-transparent hover:border-[#F97316]/20">
                  <span className="material-symbols-outlined text-sm">
                    edit_square
                  </span>
                  Edit Curriculum
                </button>
              </div>
            </div>
          </div>

          {/* Course Card 2: Draft */}
          <div className="group flex flex-col bg-surface-container-low rounded-2xl overflow-hidden relative border border-outline-variant/5 hover:border-outline-variant/20 transition-all duration-500 hover:shadow-[0_16px_64px_0_rgba(0,0,0,0.4)]">
            <div className="h-48 w-full relative overflow-hidden bg-surface-container-lowest">
              <div className="absolute inset-0 bg-surface-container-high/50 flex items-center justify-center z-10 backdrop-blur-sm">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">
                  construction
                </span>
              </div>
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUHN1VkR2YCRSp2kmsWHz7Lj7pv1kW2Edp1oS3RWr497WPomKnU2ZvUkubtP2WZkShZ_RKCp2mlCEI-g4JNIe3zuWjW8m-IlJRfqipeJmZnFyAvDdpW9uxVaVDUEfhejc9qavn112Rv707r5IgcjJwt3gvZmQldeIPZyOLOuXIrNBpZiHudD9qRWfd03QrCh4ZAVmus4xmi1PtyTzrPip75SzO3w6J8yvXSEEXCPWHIBVZ64HyNOYI3jXyvqibZ6BxMOIzp2hdBuI"
                alt="Machine Learning Foundations Course Thumbnail"
                fill
                className="object-cover opacity-30 grayscale group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
              <div className="absolute top-4 left-4 z-20 flex gap-2">
                <span className="bg-surface-variant text-on-surface-variant border border-outline-variant/30 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>{' '}
                  Draft
                </span>
              </div>
              <div className="absolute top-4 right-4 z-20">
                <span className="bg-surface-container-highest/80 text-on-surface text-xs font-medium px-2 py-1 rounded-md border border-outline-variant/20 backdrop-blur-md">
                  65% Complete
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 relative -mt-6 bg-surface-container-low rounded-t-2xl z-20">
              <h3 className="text-xl font-['Sora'] font-semibold text-on-surface/80 leading-tight mb-2 group-hover:text-on-surface transition-colors line-clamp-2">
                Machine Learning Foundations
              </h3>
              <div className="mt-4 mb-6 space-y-2">
                <div className="flex justify-between text-xs text-on-surface-variant font-body">
                  <span>Curriculum Progress</span>
                  <span>8/12 Modules</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-outline-variant w-[65%] rounded-full"></div>
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-outline-variant/10">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-on-surface hover:text-[#F97316] bg-[#F97316]/5 hover:bg-[#F97316]/10 rounded-lg transition-colors border border-[#F97316]/20">
                  <span className="material-symbols-outlined text-sm">
                    edit_document
                  </span>
                  Continue Editing
                </button>
              </div>
            </div>
          </div>

          {/* Course Card 3: Published */}
          <div className="group flex flex-col bg-surface-container-low rounded-2xl overflow-hidden relative border border-outline-variant/5 hover:border-outline-variant/20 transition-all duration-500 hover:shadow-[0_16px_64px_0_rgba(0,0,0,0.4)]">
            <div className="h-48 w-full relative overflow-hidden bg-surface-container-lowest">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1g0KhfybbcSSq-A2VWC4Sq1GextKIFSDHngZYWenmPZVPCvHPdS3OXjI6PzRv4CBHOCmLM0rIDVXJTdS46H7PLiQlS9QbD5J2W-JF7sQq2cu5DD4uLgC2egACdi_1_pAVpF31j8JJT1f1aJoOilRxF2otyhO9U4qSsAslC5WoDtULV4BfBg5uoL3VltB4ZaGeRwZy46YYaUf_i2gPNtoDPp1X1LnHfXioPSYvsQPROJi1ePPSq6HbK_pVWrjg0uUjyXeKY7_lZ40"
                alt="Cybersecurity Basics Course Thumbnail"
                fill
                className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>{' '}
                  Published
                </span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1 relative -mt-6 bg-surface-container-low rounded-t-2xl">
              <h3 className="text-xl font-['Sora'] font-semibold text-on-surface leading-tight mb-2 group-hover:text-[#F97316] transition-colors line-clamp-2">
                Defensive Security Architecture
              </h3>
              <div className="flex items-center gap-6 mt-4 mb-6 text-sm text-on-surface-variant font-body">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-primary-fixed-dim">
                    group
                  </span>
                  <span>
                    892 <span className="opacity-60 text-xs">Students</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-[#F97316]">
                    star
                  </span>
                  <span>
                    4.7 <span className="opacity-60 text-xs">(156)</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 ml-auto text-on-surface font-medium">
                  <span>$8.1k</span>
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-outline-variant/10">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-on-surface-variant hover:text-[#F97316] bg-surface-container hover:bg-[#F97316]/10 rounded-lg transition-colors border border-transparent hover:border-[#F97316]/20">
                  <span className="material-symbols-outlined text-sm">
                    edit_square
                  </span>
                  Edit Curriculum
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="h-24"></div>
      </div>
    </div>
  );
}
