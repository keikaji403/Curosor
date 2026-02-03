'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getPrototypes, type Prototype } from '@/lib/storage';
import Navigation from '@/components/Navigation';
import React from 'react';
import Link from 'next/link';

/**
 * Error boundary component to catch rendering errors in prototypes.
 */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Prototype rendering error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded p-4">
          <p className="text-red-600 dark:text-red-400 font-semibold mb-2">
            Error rendering prototype:
          </p>
          <p className="text-red-600 dark:text-red-400 text-sm">
            {this.state.error?.message || 'An unknown error occurred'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Dynamic route page for displaying a prototype.
 * Renders the React component code stored in the prototype.
 */
export default function PrototypePage() {
  const params = useParams();
  const id = params.id as string;
  const [prototype, setPrototype] = useState<Prototype | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [Component, setComponent] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const prototypes = getPrototypes();
    const found = prototypes.find((p) => p.id === id);
    
    if (!found) {
      setError('Prototype not found');
      return;
    }

    setPrototype(found);
    setError(null);
    setComponent(null); // Reset component when id changes

    // Dynamically compile and render the component
    let isMounted = true;
    
    import('@babel/standalone')
      .then((Babel) => {
        if (!isMounted) return;
        
        try {
          // Transform JSX to JavaScript
          const transformed = Babel.transform(found.componentCode, {
            presets: ['react'],
          }).code;

          // Create a function that returns the component
          // We need React available in scope, and provide useState, useEffect, etc.
          const ReactWithHooks = {
            ...React,
            useState: React.useState,
            useEffect: React.useEffect,
            useCallback: React.useCallback,
            useMemo: React.useMemo,
            useRef: React.useRef,
            useContext: React.useContext,
          };
          
          const componentFn = new Function(
            'React',
            `
            ${transformed}
            // Handle different export patterns
            if (typeof exports !== 'undefined' && exports.default) {
              return exports.default;
            }
            if (typeof Component !== 'undefined') {
              return Component;
            }
            // Try to find the last expression/statement that might be a component
            return null;
          `
          );

          const ComponentClass = componentFn(ReactWithHooks);
          
          if (!isMounted) return;
          
          if (ComponentClass) {
            setComponent(() => ComponentClass);
            setError(null);
          } else {
            setError('Component not found. Make sure to export a component.');
          }
        } catch (compileError) {
          console.error('Compilation error:', compileError);
          if (!isMounted) return;
          setError(compileError instanceof Error ? compileError.message : 'Failed to compile component');
        }
      })
      .catch((importError) => {
        console.error('Import error:', importError);
        if (!isMounted) return;
        setError('Failed to load compiler. Make sure @babel/standalone is installed.');
      });
    
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation viewMode="prototypes" setViewMode={() => {}} />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-2xl w-full">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded p-6">
              <p className="text-red-600 dark:text-red-400 mb-2 font-semibold">Error rendering component:</p>
              <p className="text-red-600 dark:text-red-400 mb-4 text-sm">{error}</p>
              {prototype && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm text-red-700 dark:text-red-300 mb-2">
                    View code
                  </summary>
                  <pre className="text-xs overflow-auto bg-gray-100 dark:bg-gray-800 p-4 rounded mt-2">
                    <code>{prototype.componentCode}</code>
                  </pre>
                </details>
              )}
            </div>
            <Link
              href="/"
              className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              ← Back to Prototypes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!prototype) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation viewMode="prototypes" setViewMode={() => {}} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation viewMode="prototypes" setViewMode={() => {}} />
      <div className="flex-1 p-8">
        <div className="mb-4">
          <h1 className="text-2xl font-bold mb-2">{prototype.title}</h1>
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
          >
            ← Back to Prototypes
          </Link>
        </div>
        <div className="prototype-container">
          {Component ? (
            <ErrorBoundary>
              <Component />
            </ErrorBoundary>
          ) : (
            <div className="text-gray-500 dark:text-gray-400">Loading component...</div>
          )}
        </div>
      </div>
    </div>
  );
}
