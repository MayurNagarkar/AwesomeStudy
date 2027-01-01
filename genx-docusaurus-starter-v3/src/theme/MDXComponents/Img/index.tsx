import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import clsx from 'clsx';
import type {Props} from '@theme/MDXComponents/Img';

import styles from './styles.module.css';

type ImageMode = 'fit' | 'original';

export default function MDXImg(props: Props): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const [mode, setMode] = useState<ImageMode>('original');
  const [isToolbarPinned, setIsToolbarPinned] = useState(false);
  const [isToolbarHovered, setIsToolbarHovered] = useState(false);
  const [isHoverSuppressed, setIsHoverSuppressed] = useState(false);
  const [isToolbarFocused, setIsToolbarFocused] = useState(false);
  const [dimensions, setDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const viewportRef = useRef<HTMLSpanElement>(null);
  const toolbarRef = useRef<HTMLSpanElement>(null);
  const toolbarTriggerRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const {pathname} = useLocation();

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

  const closeModal = useCallback(() => {
    if (
      typeof document !== 'undefined' &&
      modalRef.current !== null &&
      document.fullscreenElement === modalRef.current
    ) {
      void document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
    setFullscreenError('');
    setIsOpen(false);
  }, []);

  // Default to "original" and close any open modal/toolbar on page or image change.
  useEffect(() => {
    setMode('original');
    resetToolbar();
    closeModal();
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
      viewportRef.current.scrollLeft = 0;
    }
  }, [pathname, props.src, closeModal, resetToolbar]);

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
      if (event.key === 'Escape' && !isOpen) {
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
  }, [isToolbarOpen, isOpen, resetToolbar]);

  // Populate natural dimensions when an image is already loaded from cache.
  useEffect(() => {
    const img = imageRef.current;
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setDimensions({width: img.naturalWidth, height: img.naturalHeight});
    } else {
      setDimensions(null);
    }
  }, [props.src]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({preventScroll: true});

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (
          modalRef.current !== null &&
          document.fullscreenElement === modalRef.current
        ) {
          // Let Escape exit fullscreen first instead of dismissing the modal immediately.
          return;
        }
        closeModal();
      }
    };
    const handleFullscreenChange = () => {
      setIsFullscreen(
        modalRef.current !== null &&
          document.fullscreenElement === modalRef.current,
      );
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      if (
        modalRef.current !== null &&
        document.fullscreenElement === modalRef.current
      ) {
        void document.exitFullscreen().catch(() => {});
      }
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      if (lastFocusedRef.current?.isConnected) {
        lastFocusedRef.current.focus({preventScroll: true});
      }
    };
  }, [isOpen, closeModal]);

  const toggleFullscreen = async () => {
    const modal = modalRef.current;
    if (!modal) {
      return;
    }

    setFullscreenError('');
    try {
      if (document.fullscreenElement === modal) {
        await document.exitFullscreen();
      } else if (modal.requestFullscreen) {
        await modal.requestFullscreen();
      } else {
        setFullscreenError('Fullscreen mode is not supported by this browser.');
      }
    } catch (error) {
      setFullscreenError(
        `Could not change fullscreen mode: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
      );
    }
  };

  const {
    alt,
    className,
    onDoubleClick,
    onKeyDown,
    onLoad,
    ...imageProps
  } = props;

  const handleLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setDimensions({width: img.naturalWidth, height: img.naturalHeight});
    }
    onLoad?.(event);
  };

  const selectMode =
    (nextMode: ImageMode) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setMode(nextMode);

      if (nextMode === 'fit' && viewportRef.current) {
        viewportRef.current.scrollTop = 0;
        viewportRef.current.scrollLeft = 0;
      }
    };

  const openModal = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    lastFocusedRef.current = toolbarTriggerRef.current ?? event.currentTarget;
    resetToolbar();
    setFullscreenError('');
    setIsOpen(true);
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

  const handleToolbarFocus = (event: React.FocusEvent<HTMLSpanElement>) => {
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

  const handleToolbarBlur = (event: React.FocusEvent<HTMLSpanElement>) => {
    if (
      toolbarRef.current &&
      !toolbarRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setIsToolbarFocused(false);
    }
  };

  const openOnKeyDown = (event: React.KeyboardEvent<HTMLImageElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      lastFocusedRef.current = imageRef.current;
      setFullscreenError('');
      setIsOpen(true);
    }
  };

  const image = (
    <span className={styles.inlineWrapper} data-image-mode={mode}>
      <span
        ref={toolbarRef}
        className={clsx(
          styles.inlineToolbar,
          isToolbarOpen && styles.inlineToolbarOpen,
          isToolbarPinned && styles.inlineToolbarPinned,
        )}
        role="group"
        aria-label="Image view controls"
        onMouseEnter={handleToolbarMouseEnter}
        onMouseLeave={handleToolbarMouseLeave}
        onFocus={handleToolbarFocus}
        onBlur={handleToolbarBlur}
      >
        <button
          ref={toolbarTriggerRef}
          type="button"
          className={styles.inlineToolbarTrigger}
          aria-label="Toggle image view controls"
          aria-expanded={isToolbarOpen}
          title={
            isToolbarPinned ? 'Close image view controls' : 'Image view controls'
          }
          onClick={toggleToolbar}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <span className={styles.inlineToolbarIcon} aria-hidden="true">
            {'\u2699\uFE0E'}
          </span>
        </button>

        <span className={styles.inlineToolbarDrawer}>
          <span className={styles.inlineToolbarButtons}>
            <button
              type="button"
              className={clsx(
                styles.inlineButton,
                mode === 'fit' && styles.inlineButtonActive,
              )}
              aria-pressed={mode === 'fit'}
              onClick={selectMode('fit')}
              onDoubleClick={(event) => event.stopPropagation()}
            >
              Fit to window
            </button>
            <button
              type="button"
              className={styles.inlineButton}
              aria-haspopup="dialog"
              title="Open image in modal"
              onClick={openModal}
              onDoubleClick={(event) => event.stopPropagation()}
            >
              Modal
            </button>
            <button
              type="button"
              className={clsx(
                styles.inlineButton,
                mode === 'original' && styles.inlineButtonActive,
              )}
              aria-pressed={mode === 'original'}
              onClick={selectMode('original')}
              onDoubleClick={(event) => event.stopPropagation()}
            >
              Original size
            </button>
          </span>
        </span>
      </span>

      <span
        ref={viewportRef}
        className={clsx(
          styles.inlineViewport,
          mode === 'original' && styles.inlineViewportOriginal,
        )}
      >
        <img
          decoding="async"
          loading="lazy"
          {...imageProps}
          alt={alt}
          className={clsx(
            className,
            styles.trigger,
            mode === 'fit' ? styles.imageFit : styles.imageOriginal,
          )}
          role="button"
          tabIndex={0}
          aria-label={`Open image${alt ? `: ${alt}` : ''}`}
          title="Double-click or press Enter to view image"
          ref={imageRef}
          onLoad={handleLoad}
          onDoubleClick={(event) => {
            onDoubleClick?.(event);
            if (!event.defaultPrevented) {
              lastFocusedRef.current = imageRef.current;
              setFullscreenError('');
              setIsOpen(true);
            }
          }}
          onKeyDown={openOnKeyDown}
        />
      </span>
    </span>
  );

  return (
    <>
      {image}
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={modalRef}
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label={alt || 'Image preview'}
            onKeyDown={(event) => {
              if (event.key !== 'Tab') {
                return;
              }
              const buttons =
                modalRef.current?.querySelectorAll<HTMLButtonElement>(
                  'button:not([disabled])',
                );
              if (!buttons?.length) {
                return;
              }

              const firstButton = buttons[0];
              const lastButton = buttons[buttons.length - 1];
              if (event.shiftKey && document.activeElement === firstButton) {
                event.preventDefault();
                lastButton.focus();
              } else if (
                !event.shiftKey &&
                document.activeElement === lastButton
              ) {
                event.preventDefault();
                firstButton.focus();
              }
            }}
            onClick={(event) => {
              event.stopPropagation();
              if (event.target === event.currentTarget) {
                closeModal();
              }
            }}
            onDoubleClick={(event) => {
              event.stopPropagation();
            }}
          >
            <div className={styles.toolbar}>
              <button
                type="button"
                className={styles.control}
                onClick={toggleFullscreen}
              >
                {isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.control}
                onClick={closeModal}
                aria-label="Close image preview"
              >
                Close
              </button>
            </div>
            <img
              className={styles.preview}
              src={imageProps.src}
              alt={alt ?? ''}
            />
            {fullscreenError && (
              <p className={styles.error} role="alert">
                {fullscreenError}
              </p>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}