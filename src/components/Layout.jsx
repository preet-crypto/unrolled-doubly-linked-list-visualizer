import React, { useState } from 'react';
import {
  LayoutDashboard,
  Network,
  GraduationCap,
  Presentation,
  Box,
  Code2,
  Gauge,
  Scale,
  Info,
  Sun,
  Moon,
  Eye,
  Menu,
  X,
  ShieldCheck,
  ShieldAlert,
  MoreHorizontal,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'visualizer', label: 'Visualizer', icon: Network },
  { id: 'learning', label: 'Learning Mode', icon: GraduationCap },
  { id: 'demo', label: 'Demonstration Mode', icon: Presentation },
  { id: 'node-structure', label: 'Node Structure', icon: Box },
  { id: 'algorithms', label: 'Algorithms', icon: Code2 },
  { id: 'complexity', label: 'Complexity Analysis', icon: Gauge },
  { id: 'comparison', label: 'Comparison', icon: Scale },
  { id: 'about', label: 'About Project', icon: Info },
];

const THEMES = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'eye-comfort', label: 'Eye Comfort', icon: Eye },
];

export default function Layout({
  activeSection,
  onNavigate,
  onModeChange,
  theme,
  onThemeChange,
  snapshot,
  integrity,
  children,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    if (sectionId === 'learning') {
      onModeChange('learning');
    } else if (sectionId === 'demo') {
      onModeChange('demo');
    }
    onNavigate(sectionId);
    setDrawerOpen(false);
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection) || NAV_ITEMS[0];

  return (
    <div
      className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Desktop Fixed Stationary Sidebar (lg+) */}
      <aside
        className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:h-dvh lg:z-40 lg:overflow-hidden border-r"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        <div className="p-4 border-b shrink-0" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              UDLL
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm leading-tight truncate">Unrolled DLL</div>
              <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                DSA Visualizer
              </div>
            </div>
          </div>
        </div>

        {/* Live quick summary */}
        <div className="px-4 pt-3 pb-1.5 shrink-0">
          <div className="theme-elevated p-2.5 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>K</div>
              <div className="text-sm font-bold font-mono">{snapshot.capacity}</div>
            </div>
            <div>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>Nodes</div>
              <div className="text-sm font-bold font-mono">{snapshot.nodeCount}</div>
            </div>
            <div>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>Items</div>
              <div className="text-sm font-bold font-mono">{snapshot.totalElements}</div>
            </div>
          </div>
        </div>

        {/* Navigation Links (Internally scrollable only on short viewports) */}
        <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-2 space-y-0.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                }}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Theme Switcher anchored at Sidebar Footer */}
        <div className="p-3.5 border-t shrink-0" style={{ borderColor: 'var(--border-color)' }}>
          <div className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
            Appearance
          </div>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
            {THEMES.map((t) => {
              const Icon = t.icon;
              const selected = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onThemeChange(t.id)}
                  title={`${t.label} Theme`}
                  className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer"
                  style={{
                    backgroundColor: selected ? 'var(--bg-surface)' : 'transparent',
                    color: selected ? 'var(--accent)' : 'var(--text-muted)',
                    boxShadow: selected ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 mb-0.5" />
                  <span className="truncate max-w-full">{t.id === 'eye-comfort' ? 'Comfort' : t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Tablet / Mobile Slide-over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="relative z-10 w-72 max-w-[82vw] h-full flex flex-col border-r shadow-xl"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
          >
            <div className="p-4 flex items-center justify-between border-b" style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  UDLL
                </div>
                <div>
                  <div className="font-bold text-sm">Unrolled DLL</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Navigation</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg cursor-pointer"
                aria-label="Close menu"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-left touch-btn cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                      color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                    }}
                  >
                    <Icon className="w-4 h-4 shrink-0" style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                Theme
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  const selected = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onThemeChange(t.id)}
                      className="flex items-center justify-center gap-1 py-2 px-1 rounded-lg text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: selected ? 'var(--bg-surface)' : 'transparent',
                        color: selected ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.id === 'eye-comfort' ? 'Warm' : t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area (Independently scrollable pane offset by fixed sidebar on lg+) */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 lg:h-dvh lg:overflow-y-auto">
        {/* Top Header */}
        <header
          className="sticky top-0 z-30 border-b backdrop-blur-md"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-surface) 90%, transparent)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-xl cursor-pointer"
                aria-label="Open navigation menu"
                style={{ color: 'var(--text-primary)' }}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold truncate">{activeNav.label}</h1>
                <p className="hidden sm:block text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  Unrolled Doubly Linked List • K = {snapshot.capacity} • {snapshot.totalElements} element(s)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Pointer Integrity Indicator */}
              <div
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                title={integrity.reason}
                style={{
                  backgroundColor: integrity.valid ? 'var(--success-soft)' : 'var(--danger-soft)',
                  color: integrity.valid ? 'var(--success)' : 'var(--danger)',
                }}
              >
                {integrity.valid ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                <span>{integrity.valid ? 'Pointers Verified' : 'Integrity Error'}</span>
              </div>

              {/* Compact Mobile/Tablet Theme Toggle Button */}
              <div className="flex lg:hidden items-center gap-1 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  const selected = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onThemeChange(t.id)}
                      aria-label={`${t.label} theme`}
                      title={`${t.label} theme`}
                      className="p-1.5 rounded-lg cursor-pointer"
                      style={{
                        backgroundColor: selected ? 'var(--bg-surface)' : 'transparent',
                        color: selected ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 md:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (< 768px) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t grid grid-cols-4 h-16"
        aria-label="Mobile Navigation"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        {[
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'learning', label: 'Learn', icon: GraduationCap },
          { id: 'demo', label: 'Demo', icon: Presentation },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleNavClick(tab.id)}
              className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer"
              style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer"
          style={{
            color: !['dashboard', 'learning', 'demo'].includes(activeSection)
              ? 'var(--accent)'
              : 'var(--text-muted)',
          }}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
