'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface PropertyDescriptionProps {
  description: string;
}

export function PropertyDescription({ description }: PropertyDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = description.length > 300;
  const displayText = isExpanded || !shouldTruncate ? description : description.slice(0, 300) + '...';

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-semibold">About this place</h2>
      <p className="text-sm leading-relaxed text-foreground/90">{displayText}</p>
      {shouldTruncate && (
        <Button
          variant="link"
          className="p-0 h-auto font-semibold underline"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show less' : 'Read more'}
        </Button>
      )}
    </div>
  );
}
