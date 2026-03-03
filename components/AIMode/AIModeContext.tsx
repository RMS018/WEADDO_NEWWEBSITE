
import React, { createContext, useContext, useState, PropsWithChildren } from 'react';

interface AIModeContextType {
  isAIModeActive: boolean;
  toggleAIMode: () => void;
  closeAIMode: () => void;
}

const AIModeContext = createContext<AIModeContextType | undefined>(undefined);

export const AIModeProvider = ({ children }: PropsWithChildren) => {
  const [isAIModeActive, setIsActive] = useState(false);

  const toggleAIMode = () => setIsActive(prev => !prev);
  const closeAIMode = () => setIsActive(false);

  return (
    <AIModeContext.Provider value={{ isAIModeActive, toggleAIMode, closeAIMode }}>
      {children}
    </AIModeContext.Provider>
  );
};

export const useAIMode = () => {
  const context = useContext(AIModeContext);
  if (!context) {
    throw new Error('useAIMode must be used within an AIModeProvider');
  }
  return context;
};
