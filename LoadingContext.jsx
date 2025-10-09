import { createContext, useState, useContext, useEffect } from "react";

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleGlobalError = (message, source, lineno, colno, error) => {
      console.error("Global error caught:", {
        message,
        source,
        lineno,
        colno,
        error,
      });
      setLoading(false);
    };

    const handleUnhandledRejection = (event) => {
      console.error("Unhandled promise rejection:", event.reason);
      setLoading(false);
    };

    window.onerror = handleGlobalError;
    window.onunhandledrejection = handleUnhandledRejection;

    return () => {
      // Cleanup to prevent memory leaks
      window.onerror = null;
      window.onunhandledrejection = null;
    };
  }, []);

  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  return useContext(LoadingContext);
};
