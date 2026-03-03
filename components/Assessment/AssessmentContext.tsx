import React, { createContext, useContext, useState, useCallback, PropsWithChildren } from 'react';

interface AssessmentContextType {
  isOpen: boolean;
  openAssessment: () => void;
  closeAssessment: () => void;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export const AssessmentProvider = ({ children }: PropsWithChildren) => {
  const [isOpen, setIsOpen] = useState(false);

  const openAssessment = useCallback(() => setIsOpen(true), []);
  const closeAssessment = useCallback(() => setIsOpen(false), []);

  return (
    <AssessmentContext.Provider value={{ isOpen, openAssessment, closeAssessment }}>
      {children}
    </AssessmentContext.Provider>
  );
};

export const useAssessment = () => {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
};