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
    if (!jsonString) return null;

    return jsonString.replace(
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
  };

  return (
    <pre className="text-sm p-4 font-mono text-white/80">
      <code dangerouslySetInnerHTML={{ __html: highlightedJson() || '' }} />
    </pre>
  );
}
