import React from 'react';
import AppBar from './components/app-bar';

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <React.Fragment>
      <AppBar />
      {children}
    </React.Fragment>
  );
}
