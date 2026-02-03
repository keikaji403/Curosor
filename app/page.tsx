'use client';

import { useState, useEffect } from 'react';
import Navigation, { type ViewMode } from '@/components/Navigation';
import DocsView from '@/components/DocsView';
import PrototypesView from '@/components/PrototypesView';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('docs');

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation viewMode={viewMode} setViewMode={setViewMode} />
      <main className="flex-1 overflow-hidden">
        {viewMode === 'docs' ? <DocsView /> : <PrototypesView />}
      </main>
    </div>
  );
}
