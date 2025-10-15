"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, BarChart3, Target, ShoppingCart, Users } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: <Home className="w-7 h-7" /> },
  { href: '/status', label: 'Status', icon: <BarChart3 className="w-7 h-7" /> },
  { href: '/missions', label: 'Missões', icon: <Target className="w-7 h-7" /> },
  { href: '/shop', label: 'Shop', icon: <ShoppingCart className="w-7 h-7" /> },
  { href: '/friends', label: 'Amigos', icon: <Users className="w-7 h-7" /> },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bg-card/80 backdrop-blur-sm border-t border-white/10 fixed bottom-0 left-0 right-0 h-20 z-20">
      <div className="max-w-3xl mx-auto flex justify-around items-center h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.href}>
              <div
                className={cn(
                  'flex flex-col items-center justify-center gap-1 p-2 transition-colors duration-200',
                  isActive ? 'text-primary' : 'text-gray-400 hover:text-white',
                )}
              >
                <div className={cn(
                  'absolute top-0 h-0.5 w-16 bg-primary transition-all duration-300',
                  isActive ? 'opacity-100' : 'opacity-0'
                )}></div>
                {item.icon}
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
