import { cn } from '@/_core/theme/cn/lib/utils';
import LayoutContainer from '@/_layout/core/container';
import Link from 'next/link';
import React from 'react';
import { NavigationMenu } from './Navigation';
import { Button } from '@/_core/theme/cn/components/ui/button';

export default function AppBar() {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      )}
    >
      <LayoutContainer>
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600" />
          <span className="font-bold tracking-tight gradient-text">
            ModernApp
          </span>
        </Link>
        <NavigationMenu />
        <div>
          <Button className="w-full">Get Started</Button>
        </div>
      </LayoutContainer>
    </header>
  );
}
