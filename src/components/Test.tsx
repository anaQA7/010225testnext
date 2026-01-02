"use client";

import React from "react";

export interface TestProps {
  /** The content displayed in the header section */
  children?: React.ReactNode;
  /** Additional CSS classes to apply */
  className?: string;
}

/**
 * Test component - A container with header elements
 */
export const Test: React.FC<TestProps> = ({ children, className = "" }) => {
  return (
    <div className={className}>
      {children || (
        <>
          <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
            Header 1
          </h1>
          <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
            Header 1
          </h1>
          <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
            Header 1
          </h1>
        </>
      )}
    </div>
  );
};

export default Test;
