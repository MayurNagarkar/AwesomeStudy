import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ImageMode = 'fit' | 'original';

interface ImageModeState {
  mode: ImageMode;
  version: number;
}

interface ImageModeContextValue {
  globalMode: ImageMode;
  version: number;
  setGlobalMode: (nextMode: ImageMode) => void;
}

const DEFAULT_IMAGE_MODE: ImageMode = 'original';
const STORAGE_KEY = 'genx-global-image-mode';

function isImageMode(value: unknown): value is ImageMode {
  return value === 'fit' || value === 'original';
}

const ImageModeContext = createContext<ImageModeContextValue>({
  globalMode: DEFAULT_IMAGE_MODE,
  version: 0,
  setGlobalMode: () => {},
});

export function ImageModeProvider({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  const [state, setState] = useState<ImageModeState>({
    mode: DEFAULT_IMAGE_MODE,
    version: 0,
  });

  // Restore saved preference after hydration to avoid SSR/client mismatches.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isImageMode(saved) && saved !== DEFAULT_IMAGE_MODE) {
        setState((prev) => ({mode: saved, version: prev.version + 1}));
      }
    } catch {
      // Ignore storage access errors (e.g., private browsing).
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isImageMode(event.newValue)) {
        const nextMode = event.newValue;
        setState((prev) => ({mode: nextMode, version: prev.version + 1}));
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setGlobalMode = useCallback((nextMode: ImageMode) => {
    setState((prev) => ({mode: nextMode, version: prev.version + 1}));
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const value = useMemo<ImageModeContextValue>(
    () => ({
      globalMode: state.mode,
      version: state.version,
      setGlobalMode,
    }),
    [state.mode, state.version, setGlobalMode],
  );

  return (
    <ImageModeContext.Provider value={value}>
      {children}
    </ImageModeContext.Provider>
  );
}

export function useImageMode(): ImageModeContextValue {
  return useContext(ImageModeContext);
}
