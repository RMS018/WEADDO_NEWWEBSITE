import React, { createContext, useContext, useState, PropsWithChildren } from 'react';

type RouterContextType = {
  route: string;
  navigate: (path: string) => void;
};

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider = ({ children }: PropsWithChildren) => {
  const [route, setRoute] = useState('/');

  const navigate = (path: string) => {
    window.scrollTo(0, 0);
    setRoute(path);
  };

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};