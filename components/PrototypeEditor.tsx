'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { savePrototype, type Prototype } from '@/lib/storage';

interface PrototypeEditorProps {
  prototype: Prototype;
  onSave: () => void;
  onDelete: () => void;
}

/**
 * Editor component for writing React component code for prototypes.
 */
export default function PrototypeEditor({
  prototype,
  onSave,
  onDelete,
}: PrototypeEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(prototype.title);
  const [componentCode, setComponentCode] = useState(prototype.componentCode);

  useEffect(() => {
    setTitle(prototype.title);
    setComponentCode(prototype.componentCode);
  }, [prototype]);

  const handleSave = useCallback(() => {
    const updated: Prototype = {
      ...prototype,
      title,
      componentCode,
      updatedAt: Date.now(),
    };
    savePrototype(updated);
    onSave();
  }, [prototype, title, componentCode, onSave]);

  // Auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSave();
    }, 1000);
    return () => clearTimeout(timer);
  }, [title, componentCode, handleSave]);

  const handleView = () => {
    router.push(`/prototypes/${prototype.id}`);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-lg font-semibold bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 flex-1"
          placeholder="Prototype title..."
        />
        <div className="flex gap-2">
          <button
            onClick={handleView}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            View Route
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Save
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1 text-sm text-red-600 dark:text-red-400 border border-red-300 dark:border-red-700 rounded-md hover:bg-red-50 dark:hover:bg-red-900"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            React Component Code
          </label>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
            Write a React component. Export it as default export. React is available globally, so use <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">React.useState</code> for hooks.
            <br />
            Example:
          </p>
          <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded mb-2 overflow-auto">
{`export default function Component() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Count: {count}</h1>
      <button 
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>
    </div>
  );
}`}
          </pre>
          <textarea
            value={componentCode}
            onChange={(e) => setComponentCode(e.target.value)}
            className="w-full h-full min-h-[500px] font-mono text-sm border border-gray-300 dark:border-gray-600 rounded p-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            placeholder={`export default function Component() {\n  return (\n    <div>\n      <h1>Hello World</h1>\n    </div>\n  );\n}`}
          />
        </div>
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Tip:</strong> Click &quot;View Route&quot; to see your prototype at{' '}
            <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">
              /prototypes/{prototype.id}
            </code>
            . Share this URL with your colleagues!
          </p>
        </div>
      </div>
    </div>
  );
}
