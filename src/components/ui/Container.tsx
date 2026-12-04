import type { ReactNode } from 'react';

type ContainerTag = 'div' | 'section' | 'header' | 'footer';

interface ContainerProps {
  as?: ContainerTag;
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Container({ as: Tag = 'div', id, className = '', children }: ContainerProps) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>
      {children}
    </Tag>
  );
}
