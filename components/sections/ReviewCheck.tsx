'use client';

/**
 * Free Google Review Check (nudgli.app/check/<code>).
 * Data loads only after the page runs in a real browser, so email link scanners
 * that just fetch the URL never trigger a paid Google lookup. Any problem shows
 * the free-trial version of the page, never an error.
 */
import { useEffect, useState } from 'react';
import { AppStoreBadge } from '@/components/ui/AppStoreBadge';

const FUNCTION_URL = 'https://lbecvdpvxjllrzrxscly.supabase.co/functions/v1/review-check';

interface Place {
  id: string;
  name: string;
  rating: number | null;
  reviews: number;
}
interface Comparison {
  query: string;
  you: Place | null;
  yourRank: number | null;
  competitors: Place[];
  leader: Place | null;
  reviewsToPassLeader: number | null;
}
type State = { kind: 'loading' } | { kind: 'ready'; c: Comparison } | { kind: 'fallback' };

const CODE = /^[a-z0-9]{8}$/;

export function ReviewCheck({ code }: { code: string }) {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    if (!CODE.test(code)) {
      setState({ kind: 'fallback' });
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    fetch(FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
      signal: ctrl.signal,
    })
      .then((r) => r.json())
      .then((d) => setState(d?.ok && d.comparison ? { kind: 'ready', c: d.comparison } : { kind: 'fallback' }))
      .catch(() => setState({ kind: 'fallback' }))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [code]);

  if (state.kind === 'loading') {
    return (
      <div className="py-24 text-center" aria-live="polite">
        <div className="mx-auto h-10 w-10 rounded-full border-4 border-teal/30 border-t-teal animate-spin" />
        <p className="mt-4 text-gray-600">Checking Google…</p>
      </div>
    );
  }

  if (state.kind === 'fallback') {
    return (
      <div>
        <h1 className="text-3xl md:text-5xl font-bold text-navy">See how your Google reviews stack up</h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          When customers search for your trade, they compare stars and review counts. Nudgli sends one text after every
          job, and happy customers get your Google review link while the job is still fresh.
        </p>
        <Cta />
      </div>
    );
  }

  const { c } = state;
  const all = [...(c.you ? [c.you] : []), ...c.competitors];
  const max = Math.max(1, ...all.map((p) => p.reviews));

  return (
    <div>
      <p className="text-sm font-semibold tracking-wide uppercase text-teal">Free Google review check</p>
      <h1 className="mt-2 text-3xl md:text-5xl font-bold text-navy">
        {c.you ? `How ${c.you.name} compares` : 'Who shows up on Google'}
      </h1>
      <p className="mt-3 text-gray-600">
        Top results for a Google search of <span className="font-semibold text-navy">“{c.query}”</span>, as of today.
      </p>

      <ul className="mt-8 space-y-3">
        {c.you && <Row place={c.you} max={max} you rank={c.yourRank} />}
        {c.competitors.map((p) => (
          <Row key={p.id} place={p} max={max} />
        ))}
      </ul>

      <div className="mt-8 rounded-2xl bg-navy text-white p-6 md:p-8">
        {c.you == null ? (
          <p className="text-xl md:text-2xl font-bold">
            Your business isn&apos;t in Google&apos;s top 20 for this search. More recent reviews help you get seen.
          </p>
        ) : c.reviewsToPassLeader && c.reviewsToPassLeader > 0 && c.leader ? (
          <p className="text-xl md:text-2xl font-bold">
            You need <span className="text-teal">{c.reviewsToPassLeader.toLocaleString()} more reviews</span> to pass{' '}
            {c.leader.name.replace(/\.+$/, '')}.
          </p>
        ) : (
          <p className="text-xl md:text-2xl font-bold">
            You have the most reviews here. <span className="text-teal">Keep the lead.</span>
          </p>
        )}
        <p className="mt-3 text-white/80">
          Nudgli texts every customer after the job. They rate it with one reply, and happy customers get your Google
          link in one tap. You do great work; this makes sure Google shows it.
        </p>
      </div>

      <Cta />
      <p className="mt-8 text-xs text-gray-500">Data from Google. Ratings and review counts are live and can change.</p>
    </div>
  );
}

function Row({ place, max, you = false, rank = null }: { place: Place; max: number; you?: boolean; rank?: number | null }) {
  return (
    <li className={`rounded-xl border p-4 ${you ? 'border-teal bg-mint' : 'border-gray-200 bg-white'}`}>
      {you && <p className="text-xs font-bold uppercase tracking-wide text-teal">You{rank ? ` · #${rank} on Google` : ''}</p>}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3">
        <p className="font-semibold text-navy">{place.name}</p>
        <p className="shrink-0 text-sm text-gray-700">
          {place.rating != null ? `${place.rating.toFixed(1)} ★ · ` : ''}
          <span className="font-semibold">{place.reviews.toLocaleString()}</span> reviews
        </p>
      </div>
      <div className="mt-2 h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${you ? 'bg-teal' : 'bg-navy/40'}`}
          style={{ width: `${Math.max(2, Math.round((place.reviews / max) * 100))}%` }}
        />
      </div>
    </li>
  );
}

function Cta() {
  return (
    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
      <AppStoreBadge />
      <p className="text-gray-600">
        <span className="font-semibold text-navy">Free 7-day trial.</span> Set up in a few minutes.
      </p>
    </div>
  );
}
