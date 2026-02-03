'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getDocs, saveDoc, deleteDoc, type Doc } from '@/lib/storage';

/**
 * Main view for managing and editing markdown documents.
 */
export default function DocsView() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<Doc | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    loadDocs();
  }, []);

  const loadDocs = () => {
    const loadedDocs = getDocs();
    setDocs(loadedDocs);
  };

  const handleCreateDoc = () => {
    const newDoc: Doc = {
      id: `doc-${Date.now()}`,
      title: 'Untitled Doc',
      content: '# New Document\n\nStart writing...',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    saveDoc(newDoc);
    loadDocs();
    setSelectedDoc(newDoc);
    setIsEditing(true);
    setEditContent(newDoc.content);
  };

  const handleSelectDoc = (doc: Doc) => {
    setSelectedDoc(doc);
    setIsEditing(false);
    setEditContent(doc.content);
  };

  const handleSave = useCallback(() => {
    if (!selectedDoc) return;
    const updatedDoc: Doc = {
      ...selectedDoc,
      content: editContent,
      updatedAt: Date.now(),
    };
    saveDoc(updatedDoc);
    loadDocs();
    setSelectedDoc(updatedDoc);
    setIsEditing(false);
  }, [selectedDoc, editContent]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this doc?')) {
      deleteDoc(id);
      loadDocs();
      if (selectedDoc?.id === id) {
        setSelectedDoc(null);
        setIsEditing(false);
      }
    }
  };

  // Auto-save on content change
  useEffect(() => {
    if (!isEditing || !selectedDoc) return;
    const timer = setTimeout(() => {
      handleSave();
    }, 1000);
    return () => clearTimeout(timer);
  }, [editContent, isEditing, selectedDoc, handleSave]);

  const filteredDocs = docs.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={handleCreateDoc}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            + New Doc
          </button>
          <input
            type="text"
            placeholder="Search docs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full mt-3 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredDocs.length === 0 ? (
            <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">
              {docs.length === 0
                ? 'No docs yet. Create your first doc!'
                : 'No docs match your search.'}
            </div>
          ) : (
            <ul className="p-2">
              {filteredDocs.map((doc) => (
                <li
                  key={doc.id}
                  className={`p-3 mb-1 rounded-md cursor-pointer transition-colors ${
                    selectedDoc?.id === doc.id
                      ? 'bg-blue-100 dark:bg-blue-900'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  onClick={() => handleSelectDoc(doc)}
                >
                  <div className="font-medium text-sm text-gray-900 dark:text-gray-100">
                    {doc.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(doc.updatedAt).toLocaleDateString()}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {docs.length === 0 && !selectedDoc ? (
          <div className="flex-1 overflow-auto">
            <div className="max-w-3xl mx-auto p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">📝 Docs</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Write and organize markdown documents for notes, PRDs, and documentation.
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
                <h3 className="font-semibold mb-3 text-blue-900 dark:text-blue-100">How Docs Work:</h3>
                <ol className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">1.</span>
                    <span>Click <strong>&quot;+ New Doc&quot;</strong> in the sidebar to create a document</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">2.</span>
                    <span>Write markdown syntax (headings with <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">#</code>, lists, code blocks, links)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">3.</span>
                    <span>Click <strong>&quot;Preview&quot;</strong> to see your markdown rendered beautifully</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">4.</span>
                    <span>Changes <strong>auto-save</strong> every second as you type</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">5.</span>
                    <span>Use the search box to find docs by title or content</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">6.</span>
                    <span>Rename docs by clicking on the title. Delete with the delete button.</span>
                  </li>
                </ol>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Storage:</strong> All your docs are stored locally in your browser. No cloud, no accounts—just your work, private to you.
                </p>
              </div>
            </div>
          </div>
        ) : selectedDoc ? (
          <>
            <div className="border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
              <input
                type="text"
                value={selectedDoc.title}
                onChange={(e) => {
                  const updated = { ...selectedDoc, title: e.target.value };
                  saveDoc(updated);
                  setSelectedDoc(updated);
                  loadDocs();
                }}
                className="text-lg font-semibold bg-transparent border-none outline-none text-gray-900 dark:text-gray-100"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {isEditing ? 'Preview' : 'Edit'}
                </button>
                <button
                  onClick={() => handleDelete(selectedDoc.id)}
                  className="px-3 py-1 text-sm text-red-600 dark:text-red-400 border border-red-300 dark:border-red-700 rounded-md hover:bg-red-50 dark:hover:bg-red-900"
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6">
              {isEditing ? (
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full h-full font-mono text-sm border-none outline-none resize-none bg-transparent text-gray-900 dark:text-gray-100"
                  placeholder="Start writing markdown..."
                />
              ) : (
                <div className="prose dark:prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {selectedDoc.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-auto">
            <div className="max-w-3xl mx-auto p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">📝 Docs</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Write and organize markdown documents for notes, PRDs, and documentation.
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
                <h3 className="font-semibold mb-3 text-blue-900 dark:text-blue-100">How Docs Work:</h3>
                <ol className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">1.</span>
                    <span>Click <strong>&quot;+ New Doc&quot;</strong> in the sidebar to create a document</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">2.</span>
                    <span>Write markdown syntax (headings with <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">#</code>, lists, code blocks, links)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">3.</span>
                    <span>Click <strong>&quot;Preview&quot;</strong> to see your markdown rendered beautifully</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">4.</span>
                    <span>Changes <strong>auto-save</strong> every second as you type</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">5.</span>
                    <span>Use the search box to find docs by title or content</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 font-semibold">6.</span>
                    <span>Rename docs by clicking on the title. Delete with the delete button.</span>
                  </li>
                </ol>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Storage:</strong> All your docs are stored locally in your browser. No cloud, no accounts—just your work, private to you.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
