'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { Skeleton, CourseCardSkeleton } from '@/components/ui/Skeleton';
import Pagination from '@/components/ui/Pagination';


// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold font-headline text-on-surface mb-2 tracking-tight">{title}</h2>
      <div className="h-px bg-outline-variant mb-8" />
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-mono text-on-surface-variant mb-3 uppercase tracking-widest">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ComponentShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [page, setPage] = useState(1);

  return (
    <div className="min-h-screen bg-surface p-8 md:p-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-black font-headline text-on-surface tracking-tight">
          SkillNest <span className="text-primary">Component Library</span>
        </h1>
        <p className="text-on-surface-variant mt-2 font-body">
          All UI components in every state and variant — Day 4.11 Showcase
        </p>
      </div>

      {/* ── BUTTONS ── */}
      <Section title="Button">
        <Row label="Variant">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </Row>
        <Row label="Loading state">
          <Button variant="primary" isLoading>Saving...</Button>
          <Button variant="secondary" isLoading>Loading</Button>
          <Button variant="danger" isLoading>Deleting</Button>
        </Row>
        <Row label="Size">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </Row>
      </Section>

      {/* ── BADGE ── */}
      <Section title="Badge">
        <Row label="Status variants">
          <Badge variant="default">Default</Badge>
          <Badge variant="completed">Completed</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </Row>
      </Section>

      {/* ── INPUT ── */}
      <Section title="Input">
        <Row label="Default">
          <div className="w-full max-w-sm">
            <Input
              label="Email address"
              placeholder="you@example.com"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>
        </Row>
        <Row label="With helper text">
          <div className="w-full max-w-sm">
            <Input
              label="Password"
              type="password"
              placeholder="Min 8 characters"
              helperText="Use a mix of letters, numbers, and symbols."
            />
          </div>
        </Row>
        <Row label="Error state">
          <div className="w-full max-w-sm">
            <Input
              label="Username"
              placeholder="your_username"
              error="Username already taken"
              defaultValue="duplicate_user"
            />
          </div>
        </Row>
        <Row label="With prefix icon">
          <div className="w-full max-w-sm">
            <Input
              label="Search"
              placeholder="Search courses..."
              prefixIcon={
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              }
            />
          </div>
        </Row>
      </Section>

      {/* ── CARD ── */}
      <Section title="Card">
        <Row label="Basic card">
          <Card className="w-72">
            <p className="text-on-surface-variant font-body text-sm">
              This is a basic card with default padding and surface styling.
            </p>
          </Card>
        </Row>
        <Row label="Card with header">
          <Card
            className="w-72"
            header={{
              title: 'My Courses',
              subtitle: '12 courses enrolled',
              action: <Button variant="secondary" size="sm">View all</Button>,
            }}
          >
            <p className="text-on-surface-variant font-body text-sm">
              Card content goes here — any React node.
            </p>
          </Card>
        </Row>
        <Row label="Hoverable card">
          <Card className="w-72" hoverable>
            <p className="text-on-surface font-body text-sm font-medium">Hover me!</p>
            <p className="text-on-surface-variant font-body text-sm">I lift on hover.</p>
          </Card>
        </Row>
      </Section>

      {/* ── MODAL ── */}
      <Section title="Modal">
        <Row label="Variants">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Open Basic Modal
          </Button>
          <Button variant="danger" onClick={() => setConfirmModalOpen(true)}>
            Open Confirm Modal
          </Button>
        </Row>

        {/* Basic modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Course Details"
        >
          <div className="space-y-4">
            <p className="text-on-surface-variant font-body">
              This is a modal dialog. Press <kbd className="px-1.5 py-0.5 rounded bg-surface-container-high text-xs font-mono">Esc</kbd> or
              click the backdrop to close. Focus is trapped inside.
            </p>
            <p className="text-on-surface-variant font-body text-sm">
              Tab through the elements below — focus stays inside the modal.
            </p>
            <Input label="Course name" placeholder="Enter course name" />
          </div>
        </Modal>

        {/* Confirm modal */}
        <Modal
          isOpen={confirmModalOpen}
          onClose={() => setConfirmModalOpen(false)}
          title="Delete Course"
          size="sm"
          actions={
            <>
              <Button variant="ghost" onClick={() => setConfirmModalOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setConfirmModalOpen(false)}>Delete</Button>
            </>
          }
        >
          <p className="text-on-surface-variant font-body">
            Are you sure you want to delete this course? This action cannot be undone.
          </p>
        </Modal>
      </Section>

      {/* ── SKELETON ── */}
      <Section title="Skeleton">
        <Row label="Course card skeleton (CourseCardSkeleton)">
          <div className="w-72">
            <CourseCardSkeleton />
          </div>
        </Row>
        <Row label="Inline skeleton shapes">
          <div className="flex items-center gap-3">
            <Skeleton circle width="w-10" height="h-10" />
            <div className="space-y-2 flex-1">
              <Skeleton height="h-4" />
              <Skeleton width="w-20" height="h-3" />
            </div>
          </div>
        </Row>
        <Row label="Text block skeleton">
          <div className="w-full max-w-lg space-y-2">
            <Skeleton height="h-4" />
            <Skeleton height="h-4" width="w-4/5" />
            <Skeleton height="h-4" width="w-3/5" />
          </div>
        </Row>
      </Section>


      {/* ── PAGINATION ── */}
      <Section title="Pagination">
        <Row label="Interactive">
          <div className="w-full">
            <p className="text-sm text-on-surface-variant mb-4 font-body">
              Current page: <strong className="text-on-surface">{page}</strong> of 10
            </p>
            <Pagination
              page={page}
              totalPages={10}
              hasNext={page < 10}
              hasPrev={page > 1}
              onPageChange={setPage}
            />
          </div>
        </Row>
      </Section>

      {/* ── COLOUR TOKENS ── */}
      <Section title="Colour Tokens">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            { name: 'primary', bg: 'bg-primary' },
            { name: 'primary-dark', bg: 'bg-primary-dark' },
            { name: 'primary-light', bg: 'bg-primary-light' },
            { name: 'success', bg: 'bg-success' },
            { name: 'warning', bg: 'bg-warning' },
            { name: 'error', bg: 'bg-error' },
            { name: 'instructor', bg: 'bg-instructor' },
            { name: 'admin', bg: 'bg-admin' },
          ].map((token) => (
            <div key={token.name} className="space-y-2">
              <div className={`h-12 rounded-lg ${token.bg}`} />
              <p className="text-xs font-mono text-on-surface-variant">{token.name}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
