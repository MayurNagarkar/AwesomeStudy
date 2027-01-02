import React, {type ReactNode} from 'react';
import {ImageModeProvider} from '@site/src/contexts/ImageModeContext';

export default function Root({children}: {children: ReactNode}): JSX.Element {
  return <ImageModeProvider>{children}</ImageModeProvider>;
}
