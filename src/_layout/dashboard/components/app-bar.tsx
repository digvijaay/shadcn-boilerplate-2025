import { SidebarTrigger } from '@/_core/theme/cn/components/ui/sidebar';
import { cn } from '@/_core/theme/cn/lib/utils';
import LayoutContainer from '@/_layout/core/container';
import React from 'react';
import UserMenu from './user-menu';

export default function AppBar() {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      )}
    >
      <LayoutContainer>
        <div className="flex items-center gap-4">
          <SidebarTrigger variant={'default'} size={'default'} />
        </div>
        <div className="flex items-center gap-4">
          <h2>hellor</h2>
          <UserMenu />
        </div>
      </LayoutContainer>
    </header>
  );
}
