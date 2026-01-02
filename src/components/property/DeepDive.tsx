'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface DeepDiveProps {
  title: string;
  content: React.ReactNode;
  initialExpanded?: boolean;
  className?: string;
}

export function DeepDive({ 
  title, 
  content, 
  initialExpanded = false,
  className = ''
}: DeepDiveProps) {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);

  return (
    <div className={`space-y-4 ${className}`}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-left group"
      >
        <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex-shrink-0 ml-4">
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-foreground/60 group-hover:text-primary transition-colors" />
          )}
        </div>
      </button>
      
      <div
        className={`overflow-hidden transition-all duration-400 ease-in-out ${
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pt-2 text-sm leading-relaxed text-foreground/90">
          {content}
        </div>
      </div>
    </div>
  );
}
