import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import {usePluginData} from '@docusaurus/useGlobalData';
import clsx from 'clsx';
import type {Props} from '@theme/MDXComponents/Img';
import {useImageMode, type ImageMode} from '@site/src/contexts/ImageModeContext';

import styles from './styles.module.css';

interface SectionImageItem {
  src: string;
  alt: string;
  pageTitle: string;
  pagePermalink: string;
}

interface SectionGallery {
  sectionLabel: string;
  images: SectionImageItem[];
}

interface SectionImagesPluginData {
  sections: Record<string, SectionGallery>;
  permalinkToSection: Record<string, string>;
}

function normalizePath(value: string): string {
  if (!value) {
    return '/';
  }
  let decoded = value;
  try {
    decoded = decodeURI(value);
  } catch {
    decoded = value;
  }
  const stripped = decoded.replace(/\/+$/, '');
  return stripped || '/';
}

function normalizeSrcForMatch(src: string | undefined): string {
  if (!src) {
    return '';
  }
  try {
    return decodeURI(src);
  } catch {
    return src;
  }
}

function stripWebpackImageHash(src: string): string {
  const clean = normalizeSrcForMatch(src).split(/[?#]/)[0];
  const fileName = clean.split('/').pop() ?? '';
  // Docusaurus mdx-loader emits /assets/images/<name>-<32-hex-hash>.<ext>
  return fileName.replace(/-[0-9a-f]{8,}(?=\.[^.]+$)/i, '').toLowerCase();
}

export default function MDXImg(props: Props): JSX.Element {
  const {globalMode, version: globalModeVersion} = useImageMode();
  const sectionImagesData = usePluginData('section-images-plugin') as
    | SectionImagesPluginData
    | undefined;
  const [isOpen, setIsOpen] = useState(false);
  const [modalItems, setModalItems] = useState<SectionImageItem[]>([]);
  const [modalIndex, setModalIndex] = useState(0);
  const [modalSectionLabel, setModalSectionLabel] = useState('');
  const [swipeOffsetX, setSwipeOffsetX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const [mode, setMode] = useState<ImageMode>(globalMode);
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
  const touchStartRef = useRef<{x: number; y: number} | null>(null);
  const swipeDirectionRef = useRef<'horizontal' | 'vertical' | null>(null);
  const globalModeRef = useRef<ImageMode>(globalMode);
  const lastAppliedGlobalVersionRef = useRef<number>(globalModeVersion);
  const {pathname} = useLocation();

  globalModeRef.current = globalMode;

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
    setSwipeOffsetX(0);
    setIsSwiping(false);
    touchStartRef.current = null;
    swipeDirectionRef.current = null;
    setIsOpen(false);
  }, []);

  // Sync with the global image mode and close any open modal/toolbar on page or image change.
  useEffect(() => {
    setMode(globalModeRef.current);
    resetToolbar();
    closeModal();
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
      viewportRef.current.scrollLeft = 0;
    }
  }, [pathname, props.src, closeModal, resetToolbar]);

  // Apply global navbar mode changes immediately across every image on the page.
  useEffect(() => {
    if (lastAppliedGlobalVersionRef.current === globalModeVersion) {
      return;
    }
    lastAppliedGlobalVersionRef.current = globalModeVersion;
    setMode(globalMode);
    if (globalMode === 'fit' && viewportRef.current) {
      viewportRef.current.scrollTop = 0;
      viewportRef.current.scrollLeft = 0;
    }
  }, [globalMode, globalModeVersion]);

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
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setModalIndex((prev) => (prev > 0 ? prev - 1 : prev));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setModalIndex((prev) =>
          prev < modalItems.length - 1 ? prev + 1 : prev,
        );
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
  }, [isOpen, closeModal, modalItems.length]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') {
      return;
    }
    const neighbors = [modalItems[modalIndex - 1], modalItems[modalIndex + 1]];
    for (const neighbor of neighbors) {
      if (neighbor?.src) {
        const preloader = new window.Image();
        preloader.src = neighbor.src;
      }
    }
  }, [isOpen, modalIndex, modalItems]);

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

  const openModalGallery = (focusTarget: HTMLElement | null) => {
    lastFocusedRef.current = focusTarget;
    resetToolbar();
    setFullscreenError('');

    const currentPath = normalizePath(pathname);
    const targetSrc = normalizeSrcForMatch(imageProps.src);
    const targetBaseName = stripWebpackImageHash(targetSrc);
    const fallbackItem: SectionImageItem = {
      src: imageProps.src ?? '',
      alt: alt ?? '',
      pageTitle: '',
      pagePermalink: currentPath,
    };

    const pageDomImgs =
      typeof document !== 'undefined'
        ? Array.from(
            document.querySelectorAll<HTMLImageElement>(
              'img[data-mdx-img="true"]',
            ),
          )
        : [];
    const domIndex = imageRef.current
      ? pageDomImgs.indexOf(imageRef.current)
      : -1;

    const sectionId = sectionImagesData?.permalinkToSection?.[currentPath];
    const gallery = sectionId
      ? sectionImagesData?.sections?.[sectionId]
      : undefined;

    if (gallery && gallery.images.length > 0) {
      const currentPageIndices: number[] = [];
      for (let i = 0; i < gallery.images.length; i++) {
        if (normalizePath(gallery.images[i].pagePermalink) === currentPath) {
          currentPageIndices.push(i);
        }
      }

      let matchedIndex = -1;

      // 1. Primary: exact DOM order on the current page (handles Webpack-hashed /assets/images/... URLs)
      if (domIndex >= 0 && domIndex < currentPageIndices.length) {
        matchedIndex = currentPageIndices[domIndex];
      }

      // 2. Fallback: match exact URL or unhashed filename on the current page
      if (matchedIndex === -1 && currentPageIndices.length > 0) {
        for (const idx of currentPageIndices) {
          const itemSrc = normalizeSrcForMatch(gallery.images[idx].src);
          if (
            itemSrc === targetSrc ||
            (targetBaseName &&
              stripWebpackImageHash(itemSrc) === targetBaseName)
          ) {
            matchedIndex = idx;
            break;
          }
        }
      }

      // 3. Fallback: match anywhere in the section gallery
      if (matchedIndex === -1) {
        matchedIndex = gallery.images.findIndex((item) => {
          const itemSrc = normalizeSrcForMatch(item.src);
          return (
            itemSrc === targetSrc ||
            (targetBaseName &&
              stripWebpackImageHash(itemSrc) === targetBaseName)
          );
        });
      }

      if (matchedIndex >= 0) {
        setModalItems(gallery.images);
        setModalIndex(matchedIndex);
        setModalSectionLabel(gallery.sectionLabel);
        setIsOpen(true);
        return;
      }
    }

    // Fallback when outside a section (or before plugin reload): browse all MDX images on the current page
    if (pageDomImgs.length > 1 && domIndex >= 0) {
      const domItems: SectionImageItem[] = pageDomImgs.map((el) => ({
        src: el.getAttribute('src') ?? '',
        alt: el.getAttribute('alt') ?? '',
        pageTitle: '',
        pagePermalink: currentPath,
      }));
      setModalItems(domItems);
      setModalIndex(domIndex);
      setModalSectionLabel('');
      setIsOpen(true);
      return;
    }

    setModalItems([fallbackItem]);
    setModalIndex(0);
    setModalSectionLabel('');
    setIsOpen(true);
  };

  const openModal = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    openModalGallery(toolbarTriggerRef.current ?? event.currentTarget);
  };

  const goToPrevImage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setModalIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToNextImage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setModalIndex((prev) => (prev < modalItems.length - 1 ? prev + 1 : prev));
  };

  const resetSwipe = () => {
    touchStartRef.current = null;
    swipeDirectionRef.current = null;
    setIsSwiping(false);
    setSwipeOffsetX(0);
  };

  const handleModalTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (modalItems.length <= 1 || event.touches.length !== 1) {
      resetSwipe();
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = {x: touch.clientX, y: touch.clientY};
    swipeDirectionRef.current = null;
    setIsSwiping(false);
    setSwipeOffsetX(0);
  };

  const handleModalTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (
      modalItems.length <= 1 ||
      !touchStartRef.current ||
      event.touches.length !== 1
    ) {
      resetSwipe();
      return;
    }

    const touch = event.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (swipeDirectionRef.current === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        return;
      }
      swipeDirectionRef.current =
        Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
    }

    if (swipeDirectionRef.current !== 'horizontal') {
      return;
    }

    const isAtEdge =
      (dx > 0 && modalIndex <= 0) ||
      (dx < 0 && modalIndex >= modalItems.length - 1);
    const damped = isAtEdge ? dx * 0.25 : dx * 0.65;
    const clamped = Math.max(-140, Math.min(140, damped));
    setIsSwiping(true);
    setSwipeOffsetX(clamped);
  };

  const handleModalTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const direction = swipeDirectionRef.current;
    resetSwipe();

    if (modalItems.length <= 1 || !start || direction !== 'horizontal') {
      return;
    }

    const touch = event.changedTouches[0];
    if (!touch) {
      return;
    }

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && modalIndex < modalItems.length - 1) {
        setModalIndex((prev) =>
          prev < modalItems.length - 1 ? prev + 1 : prev,
        );
      } else if (dx > 0 && modalIndex > 0) {
        setModalIndex((prev) => (prev > 0 ? prev - 1 : prev));
      }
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
      openModalGallery(imageRef.current);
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
          data-mdx-img="true"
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
              openModalGallery(imageRef.current);
            }
          }}
          onKeyDown={openOnKeyDown}
        />
      </span>
    </span>
  );

  const activeModalImage = modalItems[modalIndex] ?? {
    src: imageProps.src ?? '',
    alt: alt ?? '',
    pageTitle: '',
    pagePermalink: normalizePath(pathname),
  };
  const hasMultipleImages = modalItems.length > 1;
  const canGoPrev = modalIndex > 0;
  const canGoNext = modalIndex < modalItems.length - 1;
  const modalCaption = [modalSectionLabel, activeModalImage.pageTitle]
    .filter((part, idx, arr) => Boolean(part) && arr.indexOf(part) === idx)
    .join(' · ');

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
            aria-label={activeModalImage.alt || 'Image preview'}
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
            onTouchStart={handleModalTouchStart}
            onTouchMove={handleModalTouchMove}
            onTouchEnd={handleModalTouchEnd}
            onTouchCancel={resetSwipe}
          >
            {hasMultipleImages && (
              <div className={styles.modalMeta} aria-live="polite">
                <span className={styles.modalCounter}>
                  {modalIndex + 1} / {modalItems.length}
                </span>
                {modalCaption && (
                  <span className={styles.modalPageTitle}>{modalCaption}</span>
                )}
              </div>
            )}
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
            {hasMultipleImages && (
              <div
                className={clsx(styles.navZone, styles.navZonePrev)}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className={clsx(styles.navButton, styles.navPrev)}
                  onClick={goToPrevImage}
                  disabled={!canGoPrev}
                  aria-label="Previous image"
                  title="Previous image (Left Arrow)"
                >
                  <span aria-hidden="true">&#8249;</span>
                </button>
              </div>
            )}
            <img
              className={clsx(
                styles.preview,
                isSwiping && styles.previewSwiping,
              )}
              style={
                swipeOffsetX !== 0
                  ? {transform: `translateX(${swipeOffsetX}px)`}
                  : undefined
              }
              src={activeModalImage.src}
              alt={activeModalImage.alt ?? ''}
              draggable={false}
            />
            {hasMultipleImages && (
              <div
                className={clsx(styles.navZone, styles.navZoneNext)}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className={clsx(styles.navButton, styles.navNext)}
                  onClick={goToNextImage}
                  disabled={!canGoNext}
                  aria-label="Next image"
                  title="Next image (Right Arrow)"
                >
                  <span aria-hidden="true">&#8250;</span>
                </button>
              </div>
            )}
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