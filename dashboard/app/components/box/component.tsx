import { type PropsWithChildren } from 'react';

export const Box = (props: { className?: string } & PropsWithChildren) => {
  const { className = '', children } = props;
  return (
    <div
      className={`p-5 bg-[#0B1739] p-3 rounded-lg border-1 border-[#343B4F] ${className}`}
    >
      {children}
    </div>
  );
};
