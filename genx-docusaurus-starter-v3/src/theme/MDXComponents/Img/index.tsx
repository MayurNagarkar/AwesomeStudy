import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import type {Props} from '@theme/MDXComponents/Img';

import styles from './styles.module.css';

export default function MDXImg(props: Props): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const imageRef = useRef<HTMLImageElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === modalRef.current);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      imageRef.current?.focus();
    };
  }, [isOpen]);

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
    ...imageProps
  } = props;

  const openOnKeyDown = (event: React.KeyboardEvent<HTMLImageElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  const image = (
    <img
      decoding="async"
      loading="lazy"
      {...imageProps}
      alt={alt}
      className={clsx(className, styles.trigger)}
      role="button"
      tabIndex={0}
      aria-label={`Open image${alt ? `: ${alt}` : ''}`}
      title="Double-click or press Enter to view image"
      ref={imageRef}
      onDoubleClick={(event) => {
        onDoubleClick?.(event);
        if (!event.defaultPrevented) {
          setIsOpen(true);
        }
      }}
      onKeyDown={openOnKeyDown}
    />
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
              if (event.target === event.currentTarget) {
                setIsOpen(false);
              }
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
                onClick={() => setIsOpen(false)}
                aria-label="Close image preview"
              >
                Close
              </button>
            </div>
            <img className={styles.preview} src={props.src} alt={alt ?? ''} />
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
