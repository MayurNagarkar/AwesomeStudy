import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import CopyButton from '@theme-original/CodeBlock/CopyButton';
import type CopyButtonType from '@theme/CodeBlock/CopyButton';
import type {WrapperProps} from '@docusaurus/types';

import styles from './styles.module.css';

type Props = WrapperProps<typeof CopyButtonType>;

const DEFAULT_SCALE = 100;
const MIN_SCALE = 70;
const MAX_SCALE = 200;
const STEP = 10;

export default function CopyButtonWrapper(props: Props): JSX.Element {
  const [scale, setScale] = useState<number>(DEFAULT_SCALE);
  const decreaseBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const codeBlock =
      decreaseBtnRef.current?.closest<HTMLElement>('.theme-code-block');
    if (!codeBlock) {
      return;
    }
    if (scale === DEFAULT_SCALE) {
      codeBlock.style.removeProperty('--genx-code-font-size');
    } else {
      codeBlock.style.setProperty(
        '--genx-code-font-size',
        `calc(var(--ifm-code-font-size) * ${scale / 100})`,
      );
    }
  }, [scale]);

  const handleDecrease = () => {
    setScale((prev) => Math.max(MIN_SCALE, prev - STEP));
  };

  const handleIncrease = () => {
    setScale((prev) => Math.min(MAX_SCALE, prev + STEP));
  };

  const handleReset = () => {
    setScale(DEFAULT_SCALE);
  };

  return (
    <>
      <button
        ref={decreaseBtnRef}
        type="button"
        className={clsx('clean-btn', props.className, styles.sizeButton)}
        onClick={handleDecrease}
        disabled={scale <= MIN_SCALE}
        aria-label="Decrease code font size"
        title={`Decrease code font size (${scale}%)`}
      >
        <span className={styles.sizeLabel} aria-hidden="true">
          A−
        </span>
      </button>
      {scale !== DEFAULT_SCALE && (
        <button
          type="button"
          className={clsx('clean-btn', props.className, styles.sizeResetButton)}
          onClick={handleReset}
          aria-label={`Reset code font size from ${scale}% to 100%`}
          title="Reset code font size to default (100%)"
        >
          <span className={styles.sizeResetLabel}>{scale}%</span>
        </button>
      )}
      <button
        type="button"
        className={clsx('clean-btn', props.className, styles.sizeButton)}
        onClick={handleIncrease}
        disabled={scale >= MAX_SCALE}
        aria-label="Increase code font size"
        title={`Increase code font size (${scale}%)`}
      >
        <span className={styles.sizeLabel} aria-hidden="true">
          A+
        </span>
      </button>
      <CopyButton {...props} />
    </>
  );
}
