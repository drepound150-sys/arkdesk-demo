'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  List,
  Zap,
  FileText,
  Send,
  Smartphone,
  ArrowRight,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/queue', label: 'Queue', icon: List },
  { href: '/triage', label: 'Live Triage', icon: Zap },
  { href: '/ticket', label: 'Ticket Detail', icon: FileText },
  { href: '/dispatch', label: 'Dispatch', icon: Send },
  { href: '/tech', label: 'Tech PWA', icon: Smartphone },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-56 bg-surface-2 border-r border-white/5 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <h1 className="text-lg font-bold text-accent-cyan">ArkDesk Ops</h1>
        <div className="mt-2 inline-flex items-center px-2 py-1 bg-accent-cyan/10 rounded-full">
          <span className="text-xs font-semibold text-accent-cyan">INTERACTIVE DEMO</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'text-accent-cyan bg-accent-cyan/10 border-l-2 border-accent-cyan'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/5">
        <a
          href="https://arkdesk.io"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-accent-cyan text-xs hover:opacity-80 transition-opacity"
        >
          <span>Try the full product</span>
          <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
