import HomeLayout from '@/_layout/home';
import React from 'react';

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <React.Fragment>
      <HomeLayout>{children}</HomeLayout>
    </React.Fragment>
  );
}
