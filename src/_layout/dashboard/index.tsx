import { SidebarProvider } from '@/_core/theme/cn/components/ui/sidebar';
import React from 'react';
import { AppSidebar } from './components/side-bar';
import AppBar from './components/app-bar';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <React.Fragment>
      <SidebarProvider>
        <AppSidebar />
        <div>
          <AppBar />
          <main className="p-6">{children}</main>
        </div>
      </SidebarProvider>
    </React.Fragment>
  );
}
