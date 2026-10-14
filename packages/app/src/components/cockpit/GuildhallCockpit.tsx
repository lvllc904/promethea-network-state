'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, SlidersHorizontal, Bot, Map, Activity, ArrowUpRight } from 'lucide-react';
import { Button, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@promethea/ui';
import { useHUD } from '@/lib/hud-store';
import { useMesh } from '@/components/providers/mesh-provider';
import type { ThemeKey } from '@/lib/guildhall-types';
import { GuildhallThemeMenu } from '@/components/guildhall/GuildhallThemeMenu';
import { UiVersionToggle } from '@/components/layout/UiVersionToggle';
import { OneClickLister } from '@promethea/components';

// 3-Pillar Spatial Cockpit Components
import { SpatialBusProvider, useSpatialBus } from '@/context/SpatialBusContext';
import { SpatialMapSubstrate } from '@/components/spatial/SpatialMapSubstrate';
import { TownhallMarketplaceDrawer } from '@/components/marketplace/TownhallMarketplaceDrawer';
import { PrometheaCockpitDock } from '@/components/ai/PrometheaCockpitDock';

function CockpitViewInner({ children }: { children?: ReactNode }) {
  const { assets, setHUDState, activateFocusPanel } = useHUD();
  const { doc, themeState, setTheme } = useMesh();
  const [showAssetModal, setShowAssetModal] = useState(false);
  const { isMarketplaceOpen, isCockpitOpen, setIsMarketplaceOpen, setIsCockpitOpen } = useSpatialBus();
  const currentTheme = (themeState?.theme || 'dark') as ThemeKey;

  const changeTheme = (value: string) => {
    const theme = value as ThemeKey;
    if (setTheme) {
      setTheme(theme);
    }
    if (doc) {
      try {
        const ymap = doc.getMap('ui-theme');
        ymap.set('theme', theme);
        ymap.set('isAdaptive', false);
      } catch {}
    }
    activateFocusPanel(theme === 'theme-phosphor' ? 'PHOSPHOR' : theme === 'theme-16bit' ? '16BIT' : null);
  };

  return (
    <div className="relative h-[100dvh] max-h-[100dvh] w-full bg-[#07090e] text-white overflow-hidden flex flex-col select-none">
      {/* Top Sovereign Bar */}
      <header className="sticky top-0 z-50 w-full bg-slate-950/95 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.6)] shrink-0">
        <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center space-x-3">
            <Link 
              href="/" 
              className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 group"
              title="Return to Landing Page"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 font-command text-xs font-black text-slate-950 shadow-[0_0_15px_rgba(0,242,254,0.3)] group-hover:scale-105 transition-transform">
                PNS
              </span>
              <div className="hidden sm:block stat-lockup">
                <span className="font-command text-sm font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  Promethean Sovereign Cockpit
                </span>
                <span className="data-kicker text-zinc-400">
                  3-BODY SPATIAL OS
                </span>
              </div>
            </Link>
          </div>

          {/* Center Quick Toggles for View Panels */}
          <div className="flex items-center space-x-1.5 glass-panel-specular p-1 rounded-2xl">
            <button
              onClick={() => setIsMarketplaceOpen(!isMarketplaceOpen)}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                isMarketplaceOpen
                  ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
              }`}
              title="Toggle Marketplace Feed Drawer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-300" />
              <span className="hidden md:inline">Marketplace</span>
            </button>

            <button
              onClick={() => setIsCockpitOpen(!isCockpitOpen)}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                isCockpitOpen
                  ? 'bg-white/10 text-white border border-white/20 shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
              }`}
              title="Toggle Promethea AI Dock"
            >
              <Bot className="h-3.5 w-3.5 text-zinc-300" />
              <span className="hidden md:inline">Promethea</span>
            </button>

            <a
              href="https://holographic.lvhllc.org"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium text-cyan-300 hover:text-white hover:bg-cyan-500/10 border border-cyan-500/20 transition-all shadow-[0_0_12px_rgba(0,255,204,0.12)]"
              title="Launch Holographic Exchange Subsystem (holographic.lvhllc.org)"
            >
              <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span className="hidden md:inline">Holographic Chain</span>
              <ArrowUpRight className="h-3 w-3 text-cyan-400/80" />
            </a>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowAssetModal(true)}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/10 text-xs font-mono font-medium transition"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400/80" />
              <span>+ Onboard Asset</span>
            </button>

            {/* Merged Top Theme Switcher */}
            <div className="hidden sm:flex items-center p-1 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono">
              {[
                { key: 'dark', label: 'Citadel' },
                { key: 'theme-latex', label: 'LaTeX' },
                { key: 'theme-16bit', label: '16-Bit' },
                { key: 'theme-phosphor', label: 'Phosphor' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => changeTheme(t.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                    currentTheme === t.key
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="sm:hidden">
              <GuildhallThemeMenu className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/10 shadow-sm transition" />
            </div>
            <UiVersionToggle />

            <Button asChild variant="outline" size="sm" className="border-white/10 bg-white/[0.05] text-zinc-300 hover:text-white hover:bg-white/10 rounded-xl px-3 py-1.5 text-xs font-mono font-medium shadow-sm">
              <Link href="/">
                <ArrowRight className="h-3.5 w-3.5 rotate-180 mr-1.5 text-zinc-400" />
                <span>Exit to Landing</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Full-Viewport Spatial Stage */}
      <main className="relative flex-1 w-full h-[calc(100dvh-4rem)] overflow-hidden">
        {/* Pillar 1: Spatial Map Substrate (The Canvas Background) */}
        <SpatialMapSubstrate />

        {/* Pillar 2: Townhall / Marketplace Overlay Feed (Left Drawer) */}
        <TownhallMarketplaceDrawer />

        {/* Pillar 3: Promethea Sovereign Concierge Cockpit (Right Dock) */}
        <PrometheaCockpitDock />

        {/* Route Workspace Overlay (if sub-routes are opened) */}
        {children && (
          <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 p-4 overflow-y-auto">
            <div className="relative max-w-4xl w-full bg-slate-950 border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Sovereign Portal View</span>
                <Link
                  href="/cockpit"
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-zinc-200 hover:text-white transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>✕ Return to Cockpit</span>
                </Link>
              </div>
              <div className="overflow-y-auto max-h-[calc(100vh-14rem)]">
                {children}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sovereign 1-Click Asset Ingress Modal */}
      {showAssetModal && (
        <Dialog open={showAssetModal} onOpenChange={setShowAssetModal}>
          <DialogContent hiddenTitle="One-Click Asset Ingress" className="max-w-2xl border-white/10 bg-slate-950 text-white">
            <DialogHeader>
              <DialogTitle className="font-command text-2xl flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-400" />
                Sovereign 1-Click Asset Ingress
              </DialogTitle>
              <DialogDescription className="text-zinc-400">
                Upload your asset deeds, software blueprints, or financial balance sheets. The Promethea Ingress Agent will underwrite and onboard the asset automatically.
              </DialogDescription>
            </DialogHeader>
            <OneClickLister
              onComplete={(data) => {
                setHUDState({
                  assets: [
                    ...(assets || []),
                    {
                      id: String(Date.now()),
                      name: data.assetName,
                      category: data.assetType,
                      valuationUSDC: data.enterpriseValue,
                      location: data.location
                    } as any
                  ]
                });
                setShowAssetModal(false);
              }}
              onAutoList={async () => {
                return { error: 'fallback_active' };
              }}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

export function GuildhallCockpit({ children }: { children?: ReactNode }) {
  return (
    <SpatialBusProvider>
      <CockpitViewInner>{children}</CockpitViewInner>
    </SpatialBusProvider>
  );
}
