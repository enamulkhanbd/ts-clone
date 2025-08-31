"use client";

import React from 'react';

// VS Code Dark+ theme colors
const colors = {
  key: '#9CDCFE',
  string: '#CE9178',
  number: '#B5CEA8',
  boolean: '#569CD6',
  null: '#569CD6',
  bracket: '#FFD700',
  default: '#D4D4D4',
};

interface JsonViewerProps {
  jsonString: string;
}

export function JsonViewer({ jsonString }: JsonViewerProps) {
  const highlightedJson = () => {
    if (!jsonString) return { html: '', lineCount: 0 };

    const html = jsonString.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = colors.number;
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = colors.key;
          } else {
            cls = colors.string;
          }
        } else if (/true|false/.test(match)) {
          cls = colors.boolean;
        } else if (/null/.test(match)) {
          cls = colors.null;
        }
        return `<span style="color: ${cls}">${match}</span>`;
      }
    ).replace(/[{}[\]]/g, (match) => `<span style="color: ${colors.bracket}">${match}</span>`);
    
    const lineCount = (html.match(/\n/g) || []).length + 1;

    return { html, lineCount };
  };

  const { html, lineCount } = highlightedJson();

  return (
    <div className="flex text-sm font-mono bg-[#1e1e1e] text-white/80">
      <div className="text-right pr-4 py-4 text-white/40 select-none border-r border-white/10">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <div className="relative flex-grow">
         <pre className="p-4 overflow-auto whitespace-pre-wrap">
           <code dangerouslySetInnerHTML={{ __html: html }} />
         </pre>
      </div>
    </div>
  );
}