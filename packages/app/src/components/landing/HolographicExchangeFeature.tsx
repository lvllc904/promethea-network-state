'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Activity, Layers, Shield, Zap } from 'lucide-react';

const HOLOGRAPHIC_URL = 'https://holographic.lvhllc.org';

const stats = [
  { label: 'Asset tiers', value: '23' },
  { label: 'Settlement engine', value: 'WASM' },
  { label: 'ZK proof rate', value: '100%' },
  { label: 'State growth', value: 'O(1)' },
];

const capabilities = [
  { icon: Layers, label: 'Universal composability', detail: '23 cross-tier asset pairs spanning fiat, crypto, equities, commodities, and sovereign bonds.' },
  { icon: Shield, label: 'ZK commitment layer', detail: 'Every settlement is cryptographically committed before execution. No trusted intermediary required.' },
  { icon: Activity, label: 'Live holographic visualizer', detail: 'Real-time 3D parity orb with logarithmic orbital pricing, volume halo intensity, and candlestick tracking.' },
  { icon: Zap, label: 'Sub-millisecond throughput', detail: 'Rust/WASM matching engine executes 5,000 cross-tier settlement frames with conserved systemic mass invariant.' },
];

export function HolographicExchangeFeature() {
  return (
    <section
      id="holographic-exchange"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12"
      aria-labelledby="holographic-title"
    >
      {/* Section header */}
      <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="guildhall-kicker text-guildhall-consensus">New · Holographic Exchange</p>
          <h2
            id="holographic-title"
            className="mt-3 font-command text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            The universal asset settlement engine is live.
          </h2>
          <p className="mt-4 text-base leading-7 text-guildhall-muted">
            A standalone, zero-login WebAssembly exchange subsystem with a 3D holographic chain
            visualizer. Settle any asset pair across any tier — cryptographically, locally, without
            a server.
          </p>
        </div>
        <a
          href={HOLOGRAPHIC_URL}
          target="_blank"
          rel="noreferrer"
          className="guildhall-text-link shrink-0 text-guildhall-consensus"
          aria-label="Open Holographic Exchange in a new tab"
        >
          Open exchange <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden rounded-3xl border border-guildhall-line bg-guildhall-panel shadow-2xl"
      >
        {/* Preview banner — holographic aesthetic */}
        <div
          className="relative flex h-56 sm:h-72 items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #030508 0%, #070a10 40%, #0a0f1e 100%)',
            borderBottom: '1px solid var(--guildhall-line)',
          }}
        >
          {/* Animated grid backdrop */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0,255,204,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,204,0.07) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          {/* Central orb glow */}
          <div
            className="absolute h-40 w-40 rounded-full opacity-20 sm:h-52 sm:w-52"
            style={{
              background: 'radial-gradient(circle, #00ffcc 0%, #008866 40%, transparent 70%)',
              filter: 'blur(32px)',
            }}
          />
          {/* Orbital rings */}
          {[80, 120, 160].map((r) => (
            <div
              key={r}
              className="absolute rounded-full border opacity-10"
              style={{
                width: r * 2,
                height: r * 2,
                borderColor: '#00ffcc',
                animation: `spin ${6 + r / 20}s linear infinite`,
              }}
            />
          ))}
          {/* Label */}
          <div className="relative text-center">
            <p
              className="font-command text-xs tracking-[0.3em] uppercase"
              style={{ color: '#00ffcc', opacity: 0.7 }}
            >
              Holographic Parity Chain
            </p>
            <p
              className="mt-2 font-command text-4xl font-bold sm:text-5xl"
              style={{ color: '#00ffcc', textShadow: '0 0 30px rgba(0,255,204,0.5)' }}
            >
              Φ
            </p>
            <p className="mt-2 font-mono text-xs" style={{ color: '#94a3b8' }}>
              23 UNIVERSAL ASSET TIERS · LIVE
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 divide-x divide-y divide-guildhall-line sm:grid-cols-4 sm:divide-y-0">
          {stats.map(({ label, value }) => (
            <div key={label} className="p-5">
              <p
                className="font-command text-2xl font-semibold"
                style={{ color: '#00ffcc' }}
              >
                {value}
              </p>
              <p className="mt-1 text-xs text-guildhall-subtle uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>

        {/* Capabilities grid */}
        <div className="grid gap-px bg-guildhall-line sm:grid-cols-2">
          {capabilities.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="bg-guildhall-panel p-6 sm:p-8">
              <Icon className="h-5 w-5 text-guildhall-consensus" aria-hidden="true" />
              <h3 className="mt-4 font-command text-base font-semibold">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-guildhall-muted">{detail}</p>
            </div>
          ))}
        </div>

        {/* CTA footer */}
        <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center border-t border-guildhall-line">
          <p className="text-sm text-guildhall-muted">
            Zero login. Runs entirely in your browser via WebAssembly.
          </p>
          <a
            href={HOLOGRAPHIC_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-guildhall-consensus px-5 py-2.5 font-command text-sm font-semibold transition-all hover:bg-guildhall-consensus hover:text-guildhall-bg"
            style={{ color: '#00ffcc' }}
          >
            Launch holographic exchange <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      {/* Spin keyframe — injected inline for the orbital rings */}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
