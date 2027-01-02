import React, {useCallback, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import {useImageMode, type ImageMode} from '@site/src/contexts/ImageModeContext';

import styles from './styles.module.css';

interface Props {
  mobile?: boolean;
  onClick?: () => void;
}

export default function GlobalImageControlsNavbarItem({
  mobile = false,
  onClick,
}: Props): JSX.Element {
  const {globalMode, setGlobalMode} = useImageMode();
  const [isToolbarPinned, setIsToolbarPinned] = useState(false);
  const [isToolbarHovered, setIsToolbarHovered] = useState(false);
  const [isHoverSuppressed, setIsHoverSuppressed] = useState(false);
  const [isToolbarFocused, setIsToolbarFocused] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const isToolbarOpen =
    isToolbarPinned ||
    (isToolbarHovered && !isHoverSuppressed) ||
    (isToolbarFocused && !isHoverSuppressed);

  const resetToolbar = useCallback(() => {
    setIsToolbarPinned(false);
    setIsToolbarHovered(false);
    setIsHoverSuppressed(false);
    setIsToolbarFocused(false);
  }, []);

  useEffect(() => {
    if (!isToolbarOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        toolbarRef.current &&
        !toolbarRef.current.contains(event.target as Node)
      ) {
        resetToolbar();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsToolbarPinned(false);
        setIsToolbarFocused(false);
        setIsHoverSuppressed(true);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isToolbarOpen, resetToolbar]);

  const handleSelectMode =
    (nextMode: ImageMode) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setGlobalMode(nextMode);
      if (mobile) {
        onClick?.();
      }
    };

  const toggleToolbar = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isToolbarPinned) {
      setIsToolbarPinned(false);
      setIsHoverSuppressed(true);
    } else {
      setIsToolbarPinned(true);
      setIsHoverSuppressed(false);
    }
  };

  const handleToolbarMouseEnter = () => {
    setIsToolbarHovered(true);
  };

  const handleToolbarMouseLeave = () => {
    setIsToolbarHovered(false);
    setIsHoverSuppressed(false);
  };

  const handleToolbarFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    let isFocusVisible = false;
    try {
      isFocusVisible = event.target.matches(':focus-visible');
    } catch {
      isFocusVisible = false;
    }
    if (isFocusVisible) {
      setIsToolbarFocused(true);
      setIsHoverSuppressed(false);
    }
  };

  const handleToolbarBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      toolbarRef.current &&
      !toolbarRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setIsToolbarFocused(false);
    }
  };

  if (mobile) {
    return (
      <li className={clsx('menu__list-item', styles.mobileItem)}>
        <div
          className={styles.mobileControls}
          role="group"
          aria-label="Global image view controls"
        >
          <span className={styles.mobileLabel}>
            <span aria-hidden="true">{'\u2699\uFE0E'}</span> Images
          </span>
          <div className={styles.mobileButtons}>
            <button
              type="button"
              className={clsx(
                styles.navbarButton,
                globalMode === 'fit' && styles.navbarButtonActive,
              )}
              aria-pressed={globalMode === 'fit'}
              onClick={handleSelectMode('fit')}
            >
              Fit to window
            </button>
            <button
              type="button"
              className={clsx(
                styles.navbarButton,
                globalMode === 'original' && styles.navbarButtonActive,
              )}
              aria-pressed={globalMode === 'original'}
              onClick={handleSelectMode('original')}
            >
              Original size
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <div className={clsx('navbar__item', styles.navbarItemWrapper)}>
      <div
        ref={toolbarRef}
        className={clsx(
          styles.navbarToolbar,
          isToolbarOpen && styles.navbarToolbarOpen,
          isToolbarPinned && styles.navbarToolbarPinned,
        )}
        role="group"
        aria-label="Global image view controls"
        onMouseEnter={handleToolbarMouseEnter}
        onMouseLeave={handleToolbarMouseLeave}
        onFocus={handleToolbarFocus}
        onBlur={handleToolbarBlur}
      >
        <span className={styles.navbarDrawer}>
          <span className={styles.navbarButtons}>
            <button
              type="button"
              className={clsx(
                styles.navbarButton,
                globalMode === 'fit' && styles.navbarButtonActive,
              )}
              aria-pressed={globalMode === 'fit'}
              title="Apply Fit to window to all images"
              onClick={handleSelectMode('fit')}
            >
              Fit to window
            </button>
            <button
              type="button"
              className={clsx(
                styles.navbarButton,
                globalMode === 'original' && styles.navbarButtonActive,
              )}
              aria-pressed={globalMode === 'original'}
              title="Apply Original size to all images"
              onClick={handleSelectMode('original')}
            >
              Original size
            </button>
          </span>
        </span>

        <button
          type="button"
          className={styles.navbarTrigger}
          aria-label="Toggle global image view controls"
          aria-expanded={isToolbarOpen}
          title={
            isToolbarPinned
              ? 'Close global image view controls'
              : 'Global image view controls (applies to all images)'
          }
          onClick={toggleToolbar}
        >
          <span className={styles.navbarIcon} aria-hidden="true">
            {'\u2699\uFE0E'}
          </span>
        </button>
      </div>
    </div>
  );
}
