'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';

export default function CreateCoursePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');

  return (
    <div className="flex-1 pt-8 px-8 pb-12 w-full max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-['Sora'] font-bold text-white">Create New Course</h1>
        <p className="text-on-surface-variant text-sm mt-1">Share your expertise with the world</p>
      </div>

      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/15 p-8 space-y-6">
        <Input
          label="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Advanced Machine Learning"
          prefixIcon={<span className="material-symbols-outlined text-xl">school</span>}
        />

        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what students will learn..."
          rows={4}
        />

        <div className="grid grid-cols-2 gap-6">
          <Input
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Data Science"
            prefixIcon={<span className="material-symbols-outlined text-xl">category</span>}
          />
          <Input
            label="Price (USD)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="49.99"
            prefixIcon={<span className="material-symbols-outlined text-xl">attach_money</span>}
          />
        </div>

        {/* Thumbnail placeholder */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
            Course Thumbnail
          </label>
          <div className="h-40 rounded-xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-2 hover:border-primary/40 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-3xl text-on-surface-variant/40">cloud_upload</span>
            <p className="text-sm text-on-surface-variant">Click to upload or drag & drop</p>
            <p className="text-xs text-on-surface-variant/60">PNG, JPG up to 5MB</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="secondary">Save as Draft</Button>
          <Button variant="primary">
            Publish Course
            <span className="material-symbols-outlined text-lg">rocket_launch</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
