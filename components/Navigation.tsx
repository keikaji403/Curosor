'use client';

import { useRouter, usePathname } from 'next/navigation';

export type ViewMode = 'docs' | 'prototypes';

interface NavigationProps {
  viewMode?: ViewMode;
  setViewMode?: (mode: ViewMode) => void;
}

/**
 * Main navigation component for switching between Docs and Prototypes views.
 */
export default function Navigation({ viewMode, setViewMode }: NavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  
  // Determine current view mode from pathname
  const currentView = pathname?.startsWith('/prototypes') ? 'prototypes' : 'docs';
  const activeView = viewMode || currentView;

  const handleNavClick = (mode: ViewMode) => {
    if (setViewMode) {
      setViewMode(mode);
    } else {
      // If no setViewMode provided (e.g., on prototype route page), navigate to home
      router.push('/');
    }
  };

  return (
    <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          <button
            onClick={() => handleNavClick('docs')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeView === 'docs'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Docs
          </button>
          <button
            onClick={() => handleNavClick('prototypes')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeView === 'prototypes'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Prototypes
          </button>
        </div>
      </div>
    </nav>
  );
}
