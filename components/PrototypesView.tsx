'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';
import {
  getPrototypes,
  savePrototype,
  deletePrototype,
  type Prototype,
} from '@/lib/storage';
import PrototypeEditor from './PrototypeEditor';

/**
 * Main view for managing prototypes as routes.
 */
export default function PrototypesView() {
  const router = useRouter();
  const [prototypes, setPrototypes] = useState<Prototype[]>([]);
  const [selectedPrototype, setSelectedPrototype] =
    useState<Prototype | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPrototypes();
  }, []);

  const loadPrototypes = () => {
    const loaded = getPrototypes();
    setPrototypes(loaded);
  };

  const handleCreatePrototype = () => {
    const newPrototype: Prototype = {
      id: `proto-${Date.now()}`,
      title: 'Untitled Prototype',
      componentCode: `export default function Component() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Hello World</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Start editing this component to create your prototype.
      </p>
      <button 
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        onClick={() => setCount(count + 1)}
      >
        Clicked {count} times
      </button>
    </div>
  );
}`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    savePrototype(newPrototype);
    loadPrototypes();
    setSelectedPrototype(newPrototype);
  };

  const handleSelectPrototype = (proto: Prototype) => {
    setSelectedPrototype(proto);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this prototype?')) {
      deletePrototype(id);
      loadPrototypes();
      if (selectedPrototype?.id === id) {
        setSelectedPrototype(null);
      }
    }
  };

  const handleViewRoute = (id: string) => {
    router.push(`/prototypes/${id}`);
  };

  const filteredPrototypes = prototypes.filter(
    (proto) =>
      proto.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proto.componentCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={handleCreatePrototype}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            + New Prototype
          </button>
          <input
            type="text"
            placeholder="Search prototypes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full mt-3 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredPrototypes.length === 0 ? (
            <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">
              {prototypes.length === 0
                ? 'No prototypes yet. Create your first prototype!'
                : 'No prototypes match your search.'}
            </div>
          ) : (
            <ul className="p-2">
              {filteredPrototypes.map((proto) => (
                <li
                  key={proto.id}
                  className={`p-3 mb-1 rounded-md transition-colors ${
                    selectedPrototype?.id === proto.id
                      ? 'bg-blue-100 dark:bg-blue-900'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div
                    className="cursor-pointer"
                    onClick={() => handleSelectPrototype(proto)}
                  >
                    <div className="font-medium text-sm text-gray-900 dark:text-gray-100">
                      {proto.title}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {new Date(proto.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button
                    onClick={() => handleViewRoute(proto.id)}
                    className="mt-2 w-full text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded text-gray-700 dark:text-gray-300"
                  >
                    View Route
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Main Content */}
      {prototypes.length === 0 && !selectedPrototype ? (
        <div className="flex-1 overflow-auto">
          <div className="max-w-3xl mx-auto p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">⚡ Prototypes</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Create interactive React components that become shareable routes.
              </p>
            </div>
            
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-6">
              <h3 className="font-semibold mb-3 text-green-900 dark:text-green-100">How Prototypes Work:</h3>
              <ol className="space-y-2 text-sm text-green-800 dark:text-green-200">
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">1.</span>
                  <span>Click <strong>&quot;+ New Prototype&quot;</strong> in the sidebar to create a prototype</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">2.</span>
                  <span>Write React component code using JSX and Tailwind CSS classes</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">3.</span>
                  <span>Export your component: <code className="bg-green-100 dark:bg-green-900 px-1 rounded">export default function Component() {'{...}'}</code></span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">4.</span>
                  <span>Click <strong>&quot;View Route&quot;</strong> to see your prototype live</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">5.</span>
                  <span>Each prototype gets a unique URL: <code className="bg-green-100 dark:bg-green-900 px-1 rounded">/prototypes/[id]</code></span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-semibold">6.</span>
                  <span><strong>Share the URL</strong> with colleagues to show your interactive work</span>
                </li>
              </ol>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-4">
              <h4 className="font-semibold mb-2 text-sm">Example Component Code:</h4>
              <pre className="text-xs bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded overflow-x-auto">
{`// Simple example
export default function Component() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Hello World</h1>
      <p className="text-gray-600 dark:text-gray-400">
        This is a React component rendered as a route!
      </p>
    </div>
  );
}

// With state (use React.useState)
export default function Component() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Count: {count}</h1>
      <button 
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}`}
              </pre>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                <strong>Note:</strong> Use <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">React.useState</code> instead of importing useState. React is available globally.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Storage:</strong> All prototypes are stored locally in your browser. Each prototype becomes a real Next.js route that you can share with anyone who has access to your app.
              </p>
            </div>
          </div>
        </div>
      ) : selectedPrototype ? (
        <PrototypeEditor
          key={selectedPrototype.id}
          prototype={selectedPrototype}
          onSave={loadPrototypes}
          onDelete={() => handleDelete(selectedPrototype.id)}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
          <div className="text-center">
            <p className="text-lg mb-2">No prototype selected</p>
            <p className="text-sm">
              Create a new prototype or select one from the sidebar
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
