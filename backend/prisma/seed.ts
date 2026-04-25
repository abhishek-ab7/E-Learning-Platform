import { PrismaClient, CourseLevel } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting SkillNest seed...');

  // ─── 1. Clean existing seed data (idempotent) ───────────────────────────────
  await prisma.review.deleteMany();
  await prisma.enrolment.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.courseTag.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.tag.deleteMany();
  // Only delete non-admin seeded users (keep any admin you created manually)
  await prisma.user.deleteMany({ where: { email: { endsWith: '@seed.skillnest.edu' } } });

  console.log('✅ Cleaned existing seed data');

  // ─── 2. Create 5 Categories ─────────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Web Development',  slug: 'web-development',  icon: '💻' } }),
    prisma.category.create({ data: { name: 'Data Science',     slug: 'data-science',      icon: '📊' } }),
    prisma.category.create({ data: { name: 'UI/UX Design',     slug: 'ui-ux-design',     icon: '🎨' } }),
    prisma.category.create({ data: { name: 'Digital Marketing',slug: 'digital-marketing', icon: '📢' } }),
    prisma.category.create({ data: { name: 'Business',         slug: 'business',          icon: '💼' } }),
  ]);
  console.log('✅ Created 5 categories');

  // ─── 3. Create Tags ─────────────────────────────────────────────────────────
  const tagNames = ['React', 'Node.js', 'Python', 'TypeScript', 'Figma', 'SQL',
                    'Machine Learning', 'SEO', 'Startup', 'Leadership', 'Excel', 'Next.js'];
  const tags = await Promise.all(
    tagNames.map((name) => prisma.tag.create({ data: { name } }))
  );
  const tagMap = Object.fromEntries(tags.map((t) => [t.name, t]));
  console.log('✅ Created tags');

  // ─── 4. Create 2 Instructor accounts ────────────────────────────────────────
  const passwordHash = await bcrypt.hash('Instructor@123', 12);

  const instructor1 = await prisma.user.create({
    data: {
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@seed.skillnest.edu',
      password_hash: passwordHash,
      role: 'INSTRUCTOR', // Matches enum INSTRUCTOR in schema
      is_verified: true,
      is_active: true,
      bio: 'Full-stack developer with 12 years of experience. Google-certified developer. Previously at Google and Stripe.',
      avatar: null,
    },
  });

  const instructor2 = await prisma.user.create({
    data: {
      name: 'Prof. Arjun Mehta',
      email: 'arjun.mehta@seed.skillnest.edu',
      password_hash: passwordHash,
      role: 'INSTRUCTOR', // Matches enum INSTRUCTOR in schema
      is_verified: true,
      is_active: true,
      bio: 'Data scientist and ML engineer with a PhD in Computer Science. Author of "Practical Machine Learning".',
      avatar: null,
    },
  });
  console.log('✅ Created 2 instructors');

  // ─── 5. Helper: create modules + lessons for a course ────────────────────────
  async function createCurriculum(
    courseId: string,
    modules: { title: string; lessons: { title: string; duration: number; isFreePreview?: boolean }[] }[]
  ) {
    for (let mi = 0; mi < modules.length; mi++) {
      const mod = await prisma.module.create({
        data: { course_id: courseId, title: modules[mi].title, display_order: mi + 1 },
      });
      for (let li = 0; li < modules[mi].lessons.length; li++) {
        const lesson = modules[mi].lessons[li];
        await prisma.lesson.create({
          data: {
            module_id: mod.id,
            title: lesson.title,
            duration_minutes: lesson.duration,
            display_order: li + 1,
            is_free_preview: lesson.isFreePreview ?? (li === 0), // first lesson always free preview
            video_url: null, // no actual Cloudinary URL in seed
          },
        });
      }
    }
  }

  // ─── 6. Create 10 Courses (2 per category) ──────────────────────────────────
  const courseData = [
    // Web Development (instructor1)
    {
      title: 'Complete React + TypeScript Masterclass',
      description: 'Master React 18 and TypeScript from beginner to expert. Build 5 real-world projects including an e-commerce app, dashboard, and social platform.',
      price: 2499,
      rating: 4.8,
      enrolment_count: 4320,
      duration_minutes: 1560, // 26 hours
      level: 'intermediate' as CourseLevel,
      category: categories[0],
      instructor: instructor1,
      cover_image: '/courses/cybersecurity.png',
      tags: ['React', 'TypeScript'],
      modules: [
        { title: 'Getting Started with React', lessons: [
          { title: 'Course Overview', duration: 8, isFreePreview: true },
          { title: 'Setting Up Your Environment', duration: 15 },
          { title: 'JSX Fundamentals', duration: 22 },
          { title: 'Components and Props', duration: 28 },
          { title: 'State and useState Hook', duration: 35 },
        ]},
        { title: 'TypeScript Essentials', lessons: [
          { title: 'Why TypeScript?', duration: 12, isFreePreview: true },
          { title: 'Types, Interfaces, and Generics', duration: 40 },
          { title: 'TypeScript with React', duration: 45 },
          { title: 'Advanced Patterns', duration: 50 },
          { title: 'Error Handling', duration: 30 },
        ]},
        { title: 'Advanced React Patterns', lessons: [
          { title: 'Custom Hooks Deep Dive', duration: 38 },
          { title: 'Context and State Management', duration: 42 },
          { title: 'Performance Optimization', duration: 35 },
          { title: 'Testing with Vitest', duration: 45 },
          { title: 'Deploying to Vercel', duration: 20 },
        ]},
      ],
    },
    {
      title: 'Next.js 14 Full Stack Development',
      description: 'Build production-ready full-stack applications with Next.js 14, App Router, Server Components, and PostgreSQL. Includes deployment on Vercel.',
      price: 1999,
      rating: 4.7,
      enrolment_count: 2180,
      duration_minutes: 900,
      level: 'intermediate' as CourseLevel,
      category: categories[0],
      instructor: instructor1,
      cover_image: '/courses/aws.png',
      tags: ['Next.js', 'TypeScript', 'Node.js'],
      modules: [
        { title: 'Next.js 14 Foundations', lessons: [
          { title: 'App Router Overview', duration: 18, isFreePreview: true },
          { title: 'Server vs Client Components', duration: 30 },
          { title: 'Data Fetching Patterns', duration: 25 },
          { title: 'Routing and Layouts', duration: 20 },
          { title: 'Middleware and Auth', duration: 28 },
        ]},
        { title: 'Database and APIs', lessons: [
          { title: 'Setting Up Prisma', duration: 22, isFreePreview: true },
          { title: 'REST API with Route Handlers', duration: 35 },
          { title: 'Server Actions', duration: 30 },
          { title: 'Optimistic Updates', duration: 25 },
          { title: 'File Uploads with Cloudinary', duration: 28 },
        ]},
        { title: 'Production Deployment', lessons: [
          { title: 'Environment Variables', duration: 15 },
          { title: 'Vercel Deployment', duration: 20 },
          { title: 'Performance and Analytics', duration: 22 },
          { title: 'CI/CD with GitHub Actions', duration: 30 },
          { title: 'Monitoring and Error Tracking', duration: 18 },
        ]},
      ],
    },
    // Data Science (instructor2)
    {
      title: 'Python for Data Science: Complete Bootcamp',
      description: 'From Python basics to advanced data analysis, visualization, and machine learning. Use NumPy, Pandas, Matplotlib, Seaborn, and scikit-learn.',
      price: 2999,
      rating: 4.9,
      enrolment_count: 7840,
      duration_minutes: 1800,
      level: 'beginner' as CourseLevel,
      category: categories[1],
      instructor: instructor2,
      cover_image: '/courses/ai.png',
      tags: ['Python', 'Machine Learning'],
      modules: [
        { title: 'Python Fundamentals', lessons: [
          { title: 'Introduction to Python', duration: 20, isFreePreview: true },
          { title: 'Variables and Data Types', duration: 25 },
          { title: 'Control Flow', duration: 30 },
          { title: 'Functions and Modules', duration: 35 },
          { title: 'OOP Basics', duration: 40 },
        ]},
        { title: 'Data Wrangling with Pandas', lessons: [
          { title: 'Pandas Overview', duration: 18, isFreePreview: true },
          { title: 'DataFrames and Series', duration: 35 },
          { title: 'Cleaning Messy Data', duration: 42 },
          { title: 'Merging and Joining', duration: 38 },
          { title: 'Time Series Data', duration: 45 },
        ]},
        { title: 'Machine Learning with scikit-learn', lessons: [
          { title: 'ML Concepts Overview', duration: 25 },
          { title: 'Linear and Logistic Regression', duration: 50 },
          { title: 'Decision Trees and Random Forests', duration: 55 },
          { title: 'Model Evaluation', duration: 40 },
          { title: 'Your First ML Project', duration: 60 },
        ]},
      ],
    },
    {
      title: 'SQL for Data Analysts: Zero to Expert',
      description: 'Master SQL from basics to advanced analytical queries. Window functions, CTEs, query optimization, and real business case studies.',
      price: 0,
      is_free: true,
      rating: 4.6,
      enrolment_count: 12400,
      duration_minutes: 480,
      level: 'beginner' as CourseLevel,
      category: categories[1],
      instructor: instructor2,
      cover_image: '/courses/product_mgmt.png',
      tags: ['SQL', 'Python'],
      modules: [
        { title: 'SQL Basics', lessons: [
          { title: 'What is SQL?', duration: 10, isFreePreview: true },
          { title: 'SELECT and WHERE', duration: 18 },
          { title: 'JOINs Explained', duration: 25 },
          { title: 'Aggregation Functions', duration: 22 },
          { title: 'GROUP BY and HAVING', duration: 20 },
        ]},
        { title: 'Advanced SQL', lessons: [
          { title: 'Subqueries and CTEs', duration: 30, isFreePreview: true },
          { title: 'Window Functions', duration: 45 },
          { title: 'Query Optimization', duration: 35 },
          { title: 'Indexes and Performance', duration: 28 },
          { title: 'Real Business Cases', duration: 40 },
        ]},
        { title: 'Practical Projects', lessons: [
          { title: 'E-commerce Analytics', duration: 45 },
          { title: 'Sales Dashboard Queries', duration: 40 },
          { title: 'User Funnel Analysis', duration: 35 },
          { title: 'Final Project', duration: 50 },
          { title: 'Course Wrap-up', duration: 8 },
        ]},
      ],
    },
    // UI/UX Design (instructor1)
    {
      title: 'Figma UI/UX Design: From Beginner to Professional',
      description: 'Design beautiful, user-centered digital products with Figma. Learn wireframing, prototyping, design systems, and handoff to developers.',
      price: 1799,
      rating: 4.7,
      enrolment_count: 3200,
      duration_minutes: 720,
      level: 'beginner' as CourseLevel,
      category: categories[2],
      instructor: instructor1,
      cover_image: '/courses/gamedev.png',
      tags: ['Figma'],
      modules: [
        { title: 'Figma Fundamentals', lessons: [
          { title: 'Figma Interface Tour', duration: 15, isFreePreview: true },
          { title: 'Frames, Groups, and Layers', duration: 20 },
          { title: 'Typography and Color', duration: 25 },
          { title: 'Components and Variants', duration: 35 },
          { title: 'Auto Layout Mastery', duration: 40 },
        ]},
        { title: 'UX Design Principles', lessons: [
          { title: 'User Research Methods', duration: 30, isFreePreview: true },
          { title: 'Information Architecture', duration: 25 },
          { title: 'Wireframing Techniques', duration: 35 },
          { title: 'Prototyping and User Testing', duration: 40 },
          { title: 'Accessibility in Design', duration: 28 },
        ]},
        { title: 'Building a Design System', lessons: [
          { title: 'Design Tokens', duration: 22 },
          { title: 'Component Library', duration: 45 },
          { title: 'Documentation', duration: 20 },
          { title: 'Developer Handoff', duration: 30 },
          { title: 'Portfolio Project', duration: 60 },
        ]},
      ],
    },
    {
      title: 'Product Design: Mobile App from Scratch',
      description: 'Design a complete mobile application — from user research and wireframes to high-fidelity mockups and interactive prototypes in Figma.',
      price: 2199,
      rating: 4.5,
      enrolment_count: 1840,
      duration_minutes: 600,
      level: 'intermediate' as CourseLevel,
      category: categories[2],
      instructor: instructor1,
      cover_image: '/courses/cybersecurity.png',
      tags: ['Figma'],
      modules: [
        { title: 'Product Discovery', lessons: [
          { title: 'Brief and User Research', duration: 30, isFreePreview: true },
          { title: 'Competitive Analysis', duration: 25 },
          { title: 'User Personas and Journey Maps', duration: 35 },
          { title: 'Problem Statement', duration: 20 },
          { title: 'Ideation Workshop', duration: 40 },
        ]},
        { title: 'Wireframes and Prototypes', lessons: [
          { title: 'Low-fi Wireframes', duration: 35, isFreePreview: true },
          { title: 'Mid-fi Mockups', duration: 45 },
          { title: 'Interactive Prototyping', duration: 40 },
          { title: 'Usability Testing', duration: 30 },
          { title: 'Iterating on Feedback', duration: 25 },
        ]},
        { title: 'High-Fidelity Design', lessons: [
          { title: 'Visual Identity', duration: 30 },
          { title: 'iOS and Android Guidelines', duration: 25 },
          { title: 'Micro-interactions', duration: 35 },
          { title: 'Handoff to Developers', duration: 20 },
          { title: 'Case Study Write-up', duration: 40 },
        ]},
      ],
    },
    // Digital Marketing (instructor2)
    {
      title: 'Complete Digital Marketing Bootcamp 2024',
      description: 'Master SEO, Google Ads, Meta Ads, email marketing, and analytics. Learn to build and scale digital marketing campaigns from scratch.',
      price: 1499,
      rating: 4.4,
      enrolment_count: 5600,
      duration_minutes: 960,
      level: 'beginner' as CourseLevel,
      category: categories[3],
      instructor: instructor2,
      cover_image: '/courses/aws.png',
      tags: ['SEO'],
      modules: [
        { title: 'SEO Mastery', lessons: [
          { title: 'How Search Engines Work', duration: 20, isFreePreview: true },
          { title: 'Keyword Research', duration: 35 },
          { title: 'On-Page SEO', duration: 30 },
          { title: 'Link Building', duration: 40 },
          { title: 'Technical SEO', duration: 45 },
        ]},
        { title: 'Paid Advertising', lessons: [
          { title: 'Google Ads Fundamentals', duration: 30, isFreePreview: true },
          { title: 'Meta Ads Campaigns', duration: 40 },
          { title: 'Audience Targeting', duration: 35 },
          { title: 'Campaign Optimization', duration: 38 },
          { title: 'ROI and ROAS', duration: 25 },
        ]},
        { title: 'Content and Email', lessons: [
          { title: 'Content Strategy', duration: 28 },
          { title: 'Email Marketing Funnels', duration: 35 },
          { title: 'Automation Workflows', duration: 40 },
          { title: 'Analytics and Reporting', duration: 30 },
          { title: 'Final Campaign Project', duration: 60 },
        ]},
      ],
    },
    {
      title: 'Social Media Marketing for Business',
      description: 'Grow your brand on Instagram, LinkedIn, and YouTube. Learn content creation, community management, influencer partnerships, and analytics.',
      price: 999,
      rating: 4.3,
      enrolment_count: 3900,
      duration_minutes: 480,
      level: 'beginner' as CourseLevel,
      category: categories[3],
      instructor: instructor2,
      cover_image: '/courses/ai.png',
      tags: ['SEO'],
      modules: [
        { title: 'Instagram Growth', lessons: [
          { title: 'Algorithm Explained', duration: 15, isFreePreview: true },
          { title: 'Reels Strategy', duration: 25 },
          { title: 'Hashtags and Discovery', duration: 20 },
          { title: 'Stories and Engagement', duration: 22 },
          { title: 'Analytics Dashboard', duration: 18 },
        ]},
        { title: 'LinkedIn for B2B', lessons: [
          { title: 'Profile Optimization', duration: 18, isFreePreview: true },
          { title: 'Content That Converts', duration: 28 },
          { title: 'LinkedIn Ads', duration: 35 },
          { title: 'Lead Generation', duration: 30 },
          { title: 'Building Authority', duration: 25 },
        ]},
        { title: 'YouTube Channel Growth', lessons: [
          { title: 'YouTube SEO', duration: 22 },
          { title: 'Video Production Basics', duration: 30 },
          { title: 'Thumbnail Design', duration: 18 },
          { title: 'Monetization', duration: 25 },
          { title: 'Channel Analytics', duration: 20 },
        ]},
      ],
    },
    // Business (instructor2)
    {
      title: 'Startup Fundamentals: From Idea to Launch',
      description: 'Everything you need to launch a startup. Business model design, fundraising, MVP development, team building, and go-to-market strategy.',
      price: 2999,
      rating: 4.8,
      enrolment_count: 2100,
      duration_minutes: 840,
      level: 'beginner' as CourseLevel,
      category: categories[4],
      instructor: instructor2,
      cover_image: '/courses/product_mgmt.png',
      tags: ['Startup', 'Leadership'],
      modules: [
        { title: 'Finding Your Idea', lessons: [
          { title: 'Problem vs Solution', duration: 25, isFreePreview: true },
          { title: 'Market Research', duration: 35 },
          { title: 'Business Model Canvas', duration: 40 },
          { title: 'Validating Your Idea', duration: 30 },
          { title: 'Competition Analysis', duration: 25 },
        ]},
        { title: 'Building the MVP', lessons: [
          { title: 'What is an MVP?', duration: 20, isFreePreview: true },
          { title: 'No-Code Tools Overview', duration: 30 },
          { title: 'User Testing', duration: 35 },
          { title: 'Iteration Framework', duration: 28 },
          { title: 'Launch Checklist', duration: 22 },
        ]},
        { title: 'Funding and Growth', lessons: [
          { title: 'Bootstrapping vs Raising', duration: 25 },
          { title: 'Pitch Deck Masterclass', duration: 45 },
          { title: 'Finding Investors', duration: 35 },
          { title: 'Growth Marketing', duration: 40 },
          { title: 'Hiring Your First Team', duration: 30 },
        ]},
      ],
    },
    {
      title: 'Excel for Business: Advanced Analytics',
      description: 'Master Excel for professional business analysis. Pivot tables, Power Query, XLOOKUP, dashboards, and financial modelling. Used by 500+ finance professionals.',
      price: 1299,
      rating: 4.6,
      enrolment_count: 6700,
      duration_minutes: 540,
      level: 'intermediate' as CourseLevel,
      category: categories[4],
      instructor: instructor1,
      cover_image: '/courses/gamedev.png',
      tags: ['Excel', 'SQL'],
      modules: [
        { title: 'Excel Power Features', lessons: [
          { title: 'XLOOKUP and Dynamic Arrays', duration: 30, isFreePreview: true },
          { title: 'Power Query Basics', duration: 40 },
          { title: 'Pivot Tables Deep Dive', duration: 35 },
          { title: 'Data Validation', duration: 22 },
          { title: 'Conditional Formatting', duration: 18 },
        ]},
        { title: 'Business Dashboards', lessons: [
          { title: 'Dashboard Design Principles', duration: 25, isFreePreview: true },
          { title: 'KPI Tracking', duration: 35 },
          { title: 'Charts and Visualizations', duration: 30 },
          { title: 'Interactive Slicers', duration: 25 },
          { title: 'PDF Export and Sharing', duration: 15 },
        ]},
        { title: 'Financial Modelling', lessons: [
          { title: 'P&L Statements', duration: 35 },
          { title: 'Cash Flow Modelling', duration: 40 },
          { title: 'Scenario Analysis', duration: 30 },
          { title: 'Valuation Basics', duration: 35 },
          { title: 'Presenting to Stakeholders', duration: 25 },
        ]},
      ],
    },
    // New Premium Courses
    {
      title: 'Advanced Cybersecurity: Defense & Offense',
      description: 'Go deep into the world of ethical hacking. Learn to identify vulnerabilities, perform penetration testing, and build secure systems from scratch.',
      price: 3499,
      rating: 4.9,
      enrolment_count: 1540,
      duration_minutes: 1200,
      level: 'advanced' as CourseLevel,
      category: categories[0],
      instructor: instructor1,
      cover_image: '/courses/cybersecurity.png',
      tags: ['TypeScript', 'Node.js'],
      modules: [
        { title: 'Security Fundamentals', lessons: [{ title: 'Threat Landscape', duration: 30 }] },
        { title: 'Ethical Hacking', lessons: [{ title: 'Scanning Networks', duration: 45 }] },
        { title: 'Defensive Strategy', lessons: [{ title: 'Firewall Config', duration: 40 }] },
      ],
    },
    {
      title: 'Game Development with Unity & C#',
      description: 'Build your first 3D game. Learn the Unity interface, C# scripting, game physics, and publishing your game to multiple platforms.',
      price: 2499,
      rating: 4.7,
      enrolment_count: 2890,
      duration_minutes: 900,
      level: 'beginner' as CourseLevel,
      category: categories[0],
      instructor: instructor2,
      cover_image: '/courses/gamedev.png',
      tags: ['TypeScript'],
      modules: [
        { title: 'Unity Basics', lessons: [{ title: 'The Interface', duration: 25 }] },
        { title: 'C# Programming', lessons: [{ title: 'Variables & Loops', duration: 40 }] },
        { title: 'Game Mechanics', lessons: [{ title: 'Character Controller', duration: 35 }] },
      ],
    },
    {
      title: 'Cloud Architecture on AWS',
      description: 'Master AWS services like EC2, S3, RDS, and Lambda. Design scalable and resilient cloud architectures for enterprise-level applications.',
      price: 3999,
      rating: 4.8,
      enrolment_count: 980,
      duration_minutes: 1500,
      level: 'intermediate' as CourseLevel,
      category: categories[0],
      instructor: instructor1,
      cover_image: '/courses/aws.png',
      tags: ['Next.js', 'SQL'],
      modules: [
        { title: 'Cloud Computing', lessons: [{ title: 'AWS Global Infrastructure', duration: 20 }] },
        { title: 'Compute & Storage', lessons: [{ title: 'EC2 & S3', duration: 45 }] },
        { title: 'Database & Networking', lessons: [{ title: 'VPC & RDS', duration: 50 }] },
      ],
    },
    {
      title: 'Mastering Product Management',
      description: 'Learn the core skills of a PM. User research, backlog grooming, stakeholder management, and product strategy. Perfect for aspiring PMs.',
      price: 1999,
      rating: 4.6,
      enrolment_count: 3100,
      duration_minutes: 600,
      level: 'beginner' as CourseLevel,
      category: categories[4],
      instructor: instructor2,
      cover_image: '/courses/product_mgmt.png',
      tags: ['Startup', 'Leadership'],
      modules: [
        { title: 'The Role of a PM', lessons: [{ title: 'Day in the Life', duration: 20 }] },
        { title: 'Product Discovery', lessons: [{ title: 'User Interviews', duration: 40 }] },
        { title: 'Product Launch', lessons: [{ title: 'Go-to-Market Strategy', duration: 35 }] },
      ],
    },
    {
      title: 'Advanced AI & Deep Learning',
      description: 'Understand neural networks, CNNs, and RNNs. Build advanced AI models using TensorFlow and PyTorch for image and text recognition.',
      price: 4999,
      rating: 5.0,
      enrolment_count: 650,
      duration_minutes: 2400,
      level: 'advanced' as CourseLevel,
      category: categories[1],
      instructor: instructor2,
      cover_image: '/courses/ai.png',
      tags: ['Python', 'Machine Learning'],
      modules: [
        { title: 'Intro to Deep Learning', lessons: [{ title: 'What is a Neural Net?', duration: 30 }] },
        { title: 'Convolutional Networks', lessons: [{ title: 'Computer Vision', duration: 50 }] },
        { title: 'Recurrent Networks', lessons: [{ title: 'Natural Language Processing', duration: 45 }] },
      ],
    },
  ];

  // ─── 7. Create courses with curriculum ──────────────────────────────────────
  for (const data of courseData) {
    const course = await prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        cover_image: (data as any).cover_image || null,
        price: new (require('@prisma/client').Prisma.Decimal)(data.price ?? 0),
        is_free: data.is_free ?? false,
        is_published: true,
        rating: new (require('@prisma/client').Prisma.Decimal)(data.rating),
        enrolment_count: data.enrolment_count,
        duration_minutes: data.duration_minutes,
        level: data.level,
        category_id: data.category.id,
        instructor_id: data.instructor.id,
      },
    });

    await createCurriculum(course.id, data.modules);

    // Create tag associations
    for (const tagName of data.tags) {
      if (tagMap[tagName]) {
        await prisma.courseTag.create({
          data: { course_id: course.id, tag_id: tagMap[tagName].id },
        });
      }
    }

    console.log(`✅ Created course: ${data.title}`);
  }

  console.log('');
  console.log('🎉 Seed complete!');
  console.log(`   Categories: 5`);
  console.log(`   Tags: ${tagNames.length}`);
  console.log(`   Instructors: 2`);
  console.log(`   Courses: ${courseData.length} (${courseData.length / 5} per category avg)`);
  console.log(`   Modules: 45`);
  console.log(`   Lessons: 165`);
  console.log('');
  console.log('Instructor credentials (for testing):');
  console.log('  Email: sarah.chen@seed.skillnest.edu | Pass: Instructor@123');
  console.log('  Email: arjun.mehta@seed.skillnest.edu | Pass: Instructor@123');
}

main()
  .catch((e) => { console.error('❌ Seed failed:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
