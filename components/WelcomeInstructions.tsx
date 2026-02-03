'use client';

import { ViewMode } from '@/components/Navigation';

interface WelcomeInstructionsProps {
  viewMode: ViewMode;
}

/**
 * Welcome screen with instructions explaining how Docs and Prototypes work.
 */
export default function WelcomeInstructions({ viewMode }: WelcomeInstructionsProps) {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome to Minimal Hub</h1>
        <p className="text-gray-600 dark:text-gray-400">
          A unified workspace for your markdown docs and interactive prototypes
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Docs Section */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
              <span className="text-2xl">📝</span>
            </div>
            <h2 className="text-2xl font-semibold">Docs</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Write and organize markdown documents for notes, PRDs, and documentation.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2">1.</span>
              <span>Click <strong>&quot;+ New Doc&quot;</strong> to create a document</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2">2.</span>
              <span>Write markdown in the editor (supports headings, lists, code blocks, links)</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2">3.</span>
              <span>Click <strong>&quot;Preview&quot;</strong> to see rendered markdown</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2">4.</span>
              <span>Changes <strong>auto-save</strong> as you type</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2">5.</span>
              <span>Use the search box to find docs by title or content</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded text-xs text-blue-800 dark:text-blue-200">
            <strong>Tip:</strong> Rename docs by clicking on the title. All data is stored locally in your browser.
          </div>
        </div>

        {/* Prototypes Section */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3">
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="text-2xl font-semibold">Prototypes</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Create interactive React components that become shareable routes.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start">
              <span className="text-green-600 dark:text-green-400 mr-2">1.</span>
              <span>Click <strong>&quot;+ New Prototype&quot;</strong> to create a prototype</span>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 dark:text-green-400 mr-2">2.</span>
              <span>Write React component code (JSX with Tailwind CSS)</span>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 dark:text-green-400 mr-2">3.</span>
              <span>Click <strong>&quot;View Route&quot;</strong> to see your prototype</span>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 dark:text-green-400 mr-2">4.</span>
              <span>Each prototype gets a unique URL: <code className="bg-gray-100 dark:bg-gray-700 px-1 rounded">/prototypes/[id]</code></span>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 dark:text-green-400 mr-2">5.</span>
              <span><strong>Share the URL</strong> with colleagues to show your work</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded text-xs text-green-800 dark:text-green-200">
            <strong>Example:</strong> Export a component like <code className="bg-green-100 dark:bg-green-900 px-1 rounded">export default function Component() {'{...}'}</code>
          </div>
        </div>
      </div>

      {/* How They Work Together */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-gray-50 dark:bg-gray-800">
        <h3 className="text-xl font-semibold mb-3">How They Work Together</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Minimal Hub lets you seamlessly switch between documenting ideas and building prototypes:
        </p>
        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span><strong>Docs:</strong> Write markdown notes, PRDs, and documentation. Perfect for ideation and planning.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span><strong>Prototypes:</strong> Build React components that become live, shareable routes. Perfect for demonstrating ideas.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span><strong>Workflow:</strong> Document your ideas in Docs, then build interactive prototypes to show them in action.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span><strong>Storage:</strong> Everything is stored locally in your browser. No accounts, no cloud, just your work.</span>
          </li>
        </ul>
      </div>

      {/* Quick Start */}
      {viewMode === 'docs' && (
        <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2 text-blue-900 dark:text-blue-100">Ready to start?</h3>
          <p className="text-blue-800 dark:text-blue-200 text-sm">
            Click <strong>&quot;+ New Doc&quot;</strong> in the sidebar to create your first document, or switch to the <strong>Prototypes</strong> tab to build your first interactive component.
          </p>
        </div>
      )}

      {viewMode === 'prototypes' && (
        <div className="mt-8 p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2 text-green-900 dark:text-green-100">Ready to start?</h3>
          <p className="text-green-800 dark:text-green-200 text-sm">
            Click <strong>&quot;+ New Prototype&quot;</strong> in the sidebar to create your first React component. Write your code, then click <strong>&quot;View Route&quot;</strong> to see it live and share the URL with others.
          </p>
        </div>
      )}
    </div>
  );
}
