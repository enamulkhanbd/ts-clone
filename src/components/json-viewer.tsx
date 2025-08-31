"use client";

import React, { useEffect, useState } from 'react';

interface JsonViewerProps {
  jsonString: string;
  onJsonChange: (newJson: string) => void;
  hasError: boolean;
}

export function JsonViewer({ jsonString, onJsonChange, hasError }: JsonViewerProps) {
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    const lines = jsonString.split('\n').length;
    setLineCount(lines);
  }, [jsonString]);

  const handleJsonChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onJsonChange(event.target.value);
  };
  
  return (
    <div className="flex text-sm font-mono bg-[#1e1e1e] text-white/80 h-full">
      <div className="text-right pr-4 py-4 text-white/40 select-none border-r border-white/10">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <div className="relative flex-grow h-full">
         <textarea
            value={jsonString}
            onChange={handleJsonChange}
            spellCheck="false"
            className={
              `w-full h-full p-4 overflow-auto whitespace-pre-wrap bg-transparent text-white/80 font-mono resize-none focus:outline-none` +
              (hasError ? ' border-2 border-red-500' : '')
            }
         />
      </div>
    </div>
  );
}
