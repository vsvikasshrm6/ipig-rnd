'use client'
import React, { createContext, useState, useContext } from 'react';

interface SharedContextType {
  pageNumber: number;
  setPageNumber: (number: number) => void;
}

const SharedContext = createContext<SharedContextType | undefined>(undefined);

export function SharedProvider({ children }: { children: React.ReactNode }) {
  const [pageNumber, setPageNumber] = useState(1);

  return (
    <SharedContext.Provider value={{ pageNumber, setPageNumber }}>
      {children}
    </SharedContext.Provider>
  );
}

export function useSharedContext() {
  const context = useContext(SharedContext);
  if (context === undefined) {
    throw new Error('useSharedContext must be used within a SharedProvider');
  }
  return context;
}