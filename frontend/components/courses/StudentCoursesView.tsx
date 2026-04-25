'use client';

import Image from 'next/image';


export default function StudentCoursesView() {
  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-12">
      {/* Page Header & Filters */}
      <div className="max-w-[1400px] mx-auto mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl lg:text-5xl font-['Sora'] font-bold tracking-tight text-on-surface mb-2">
            My Learning
          </h1>
          <p className="text-on-surface-variant text-lg">
            Continue refining your expertise.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-low p-1.5 rounded-full border border-outline-variant/15">
          <button className="px-5 py-2 rounded-full bg-primary-container text-on-primary-container text-sm font-medium transition-all">
            All Courses
          </button>
          <button className="px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-sm font-medium transition-all">
            In Progress
          </button>
          <button className="px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-sm font-medium transition-all">
            Completed
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Course Card 1 */}
        <article className="group bg-surface-container-low rounded-[20px] border border-outline-variant/15 overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 ambient-shadow">
          <div className="aspect-video relative overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe4wGQ8-XhFvfG2ZQi-w7BSvy6t4NoVx0A1WHRijW-ub_to3ckqmhHExhIFgm1LwpBr7MLO7XfMnYnR2dM21Hg22Ip1lSsXsWRW8DuK_H-HUHdyECU1Z2gBF6_qK4KaSmfDK9L_mlzuMaeTFH4MH7UAs6FDrC-fInM3t8rYTwEy1TxJIbtfpsRBsvxEcdMlhcknUbdMIPzAsvJ5y5rI9lw0XAUmW45uQh0Ry20a1RZlo4gKM5WWXtMOjxFgeuZZ0XBOAFC_21Pi0w"
              alt="Cybersecurity"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-primary border border-primary/20">
              Cybersecurity
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-['Sora'] font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
              Advanced Threat Defense
            </h3>
            <p className="text-sm text-on-surface-variant mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">
                person
              </span>
              Dr. Aris Vance
            </p>
            <div className="mb-6">
              <div className="flex justify-between text-xs text-on-surface-variant mb-2">
                <span>Progress</span>
                <span>12/24 Lessons</span>
              </div>
              <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[50%] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <button className="w-full py-2.5 rounded-lg border border-outline-variant/30 text-on-surface font-medium hover:bg-surface-variant transition-colors flex items-center justify-center gap-2 text-sm">
              Continue Learning
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
        </article>

        {/* Course Card 2 */}
        <article className="group bg-surface-container-low rounded-[20px] border border-outline-variant/15 overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 ambient-shadow">
          <div className="aspect-video relative overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuACstgm1KfC8o3rRhT3TJzWYs4uKHbjEXB-50-sQHnbG4uFlSDtejtCTcSjB1pUg4ZkUOihrH-K3a4Upx3zoQzj_xtczGodmy6k7i4SaO-up88cJ_B9spuWow8_uTv2Cted9YkeIBJFFvvFymAW7FARBnROSWkZKVCkSvBzOzUylRd-gW5V7pAlZ2SCDJzTEzdMn9ZtJneOoEwYeucaC-jpqfLEQyTb7syK7nNfjlej5s3rxYihDnuNBfgafUZMk_r4ZVKr-ivMuPU"
              alt="Data Science"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-tertiary border border-tertiary/20">
              Data Science
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-['Sora'] font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
              Predictive Modeling Int.
            </h3>
            <p className="text-sm text-on-surface-variant mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">
                person
              </span>
              Prof. Sarah Chen
            </p>
            <div className="mb-6">
              <div className="flex justify-between text-xs text-on-surface-variant mb-2">
                <span>Progress</span>
                <span>4/32 Lessons</span>
              </div>
              <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[12%] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <button className="w-full py-2.5 rounded-lg border border-outline-variant/30 text-on-surface font-medium hover:bg-surface-variant transition-colors flex items-center justify-center gap-2 text-sm">
              Continue Learning
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
        </article>

        {/* Course Card 3 */}
        <article className="group bg-surface-container-low rounded-[20px] border border-outline-variant/15 overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 ambient-shadow">
          <div className="aspect-video relative overflow-hidden grayscale-[30%] opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXbv6GaSanyl2o2uQALc1XlQdXvp4MDb6YghwlQBl4m0DuPRCVLO_Yo51xuD4mfMbsmGuvaR45Mf_ZMAKCZDIoMm3EgIQQhps9mgg3ms2HcVFE6d0_p-ernovINlWtbD30sQWHmXsz__uhr_T4lbLKz04XHvaxlba9AbBciIPQv1Ko9Vm0N_5wgG5UfNCneRFmuwQPrlYSt1GBqTJCF-s1DZhX6eFZgqNrn2nG17x4xW_0VornU8L4gQUn3MJriqcLFg4F69vLPrU"
              alt="Design Systems"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-secondary border border-secondary/20">
              UI/UX
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-['Sora'] font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
              Enterprise Design Systems
            </h3>
            <p className="text-sm text-on-surface-variant mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">
                person
              </span>
              Marcus Thorne
            </p>
            <div className="mb-6">
              <div className="flex justify-between text-xs text-on-surface-variant mb-2">
                <span>Progress</span>
                <span>18/18 Lessons</span>
              </div>
              <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-full rounded-full"></div>
              </div>
            </div>
            <button className="w-full py-2.5 rounded-lg border border-outline-variant/15 text-on-surface-variant font-medium hover:bg-surface-variant hover:text-on-surface transition-colors flex items-center justify-center gap-2 text-sm">
              Review Course
              <span className="material-symbols-outlined text-[18px]">
                replay
              </span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
