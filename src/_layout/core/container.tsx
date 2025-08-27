import React from 'react';

export default function LayoutContainer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4 px-4">
      {children}
    </div>
  );
}
