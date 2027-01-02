'use client';

/**
 * Free Google Review Check (nudgli.app/check/<code>).
 * A ranked leaderboard (most reviews, then rating: how customers compare),
 * the emailed business highlighted in its place, a reachable next goal, and how
 * Nudgli closes the gap.
 *
 * Data loads only after the page runs in a real browser, so email link scanners
 * that just fetch the URL never trigger a paid Google lookup. Any problem shows
 * the free-trial version of the page, never an error.
 */
import { useEffect, useState } from 'react';
import { AppStoreBadge } from '@/components/ui/AppStoreBadge';
import { Icon } from '@/components/ui/Icon';
import { VALUE_PROPOSITIONS } from '@/lib/constants';

const FUNCTION_URL = 'https://lbecvdpvxjllrzrxscly.supabase.co/functions/v1/review-check';
/** Example pace for the "how long" math. Labeled as an example on the page. */
const EXAMPLE_REVIEWS_PER_WEEK = 2;

interface Place {
  id: string;
  name: string;
  rating: number | null;
  reviews: number;
  /** Town, only set when two listings share a name. */
  area?: string;
}
interface BoardEntry extends Place {
  isYou: boolean;
  rank: number;
}
interface Comparison {
  query: string;
  you: Place | null;
  yourRank: number | null;
  leader: Place | null;
  board: BoardEntry[];
  boardRank: number | null;
  nextUp: { name: string; reviews: number; reviewsToPass: number } | null;
  topRating: number | null;
}
type State = { kind: 'loading' } | { kind: 'ready'; c: Comparison } | { kind: 'fallback' };

const CODE = /^[a-z0-9]{8}$/;
const MIN_BOARD = 4;
const clean = (name: string) => name.replace(/\.+$/, '');
const n = (x: number) => x.toLocaleString('en-US');

/** Rows to show: the top 5, plus the business above you, you, and the one below. */
function visibleRows(board: BoardEntry[], boardRank: number | null): Array<BoardEntry | 'gap'> {
  const TOP = 5;
  if (!boardRank || boardRank <= TOP + 1) return board.slice(0, Math.max(TOP + 1, (boardRank ?? 0) + 1));
  const near = board.slice(boardRank - 2, boardRank + 1);
  return [...board.slice(0, TOP), 'gap', ...near];
}

/** Only show the example pace when the goal is within about 6 months. */
const MAX_EXAMPLE_WEEKS = 26;
function exampleWeeks(reviews: number): number {
  return Math.max(1, Math.ceil(reviews / EXAMPLE_REVIEWS_PER_WEEK));
}
function weeksLabel(weeks: number): string {
  if (weeks < 9) return `${weeks} week${weeks === 1 ? '' : 's'}`;
  return `about ${Math.round(weeks / 4.33)} months`;
}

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
      .then((d) =>
        // Fewer than 4 businesses makes a leaderboard look broken ("#1 of 1"): use the general page.
        setState(
          d?.ok && Array.isArray(d.comparison?.board) && d.comparison.board.length >= MIN_BOARD
            ? { kind: 'ready', c: d.comparison }
            : { kind: 'fallback' },
        ),
      )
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
          When customers search for your trade, they compare two things first: the star rating and the number of
          reviews. Nudgli sends one text after every job, and happy customers get your Google review link while the
          job is still fresh.
        </p>
        <HowItWorks />
        <Cta />
      </div>
    );
  }

  const { c } = state;
  const you = c.you;
  const total = c.board.length;
  const max = Math.max(1, ...c.board.map((e) => e.reviews));
  const leader = c.board[0];
  const isFirst = c.boardRank === 1;

  return (
    <div>
      {/* Hero */}
      <p className="text-sm font-semibold tracking-wide uppercase text-teal">Free Google review check</p>
      <h1 className="mt-2 text-3xl md:text-5xl font-bold text-navy leading-tight">
        {you && c.boardRank
          ? isFirst
            ? `${clean(you.name)} leads on Google reviews`
            : `${clean(you.name)} ranks #${c.boardRank} of ${total} on Google reviews`
          : `Who customers see on Google for “${c.query}”`}
      </h1>
      <p className="mt-4 text-lg text-gray-600 leading-relaxed">
        When someone searches <span className="font-semibold text-navy">“{c.query}”</span>, they compare two things
        first: <span className="font-semibold text-navy">how many reviews</span> you have and{' '}
        <span className="font-semibold text-navy">your star rating</span>. Below are the {total} businesses Google
        shows for that search, ranked the way customers compare them.
      </p>

      {/* Stats */}
      {you && (
        <div className="mt-8 grid grid-cols-3 gap-3">
          <Stat label="Your reviews" value={n(you.reviews)} sub={isFirst ? 'Most nearby' : `#1 has ${n(leader.reviews)}`} />
          <Stat
            label="Your rating"
            value={you.rating != null ? `${you.rating.toFixed(1)}★` : '—'}
            sub={c.topRating != null ? `Best nearby ${c.topRating.toFixed(1)}★` : ''}
          />
          <Stat label="Your rank" value={`#${c.boardRank}`} sub={`of ${total} on Google`} highlight />
        </div>
      )}

      {/* Leaderboard */}
      <section className="mt-10" aria-labelledby="board-title">
        <h2 id="board-title" className="text-xl md:text-2xl font-bold text-navy">
          Google review leaderboard
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          The {total} businesses Google shows for “{c.query}”, ranked by number of reviews, then star rating.
        </p>
        <ol className="mt-4 rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-200">
          {visibleRows(c.board, c.boardRank).map((e, idx) =>
            e === 'gap' ? (
              <li key={`gap-${idx}`} className="px-4 py-2 bg-gray-50 text-center text-sm text-gray-400" aria-hidden="true">
                ⋯
              </li>
            ) : (
            <li key={e.id} className={`flex items-center gap-3 md:gap-4 px-4 py-4 ${e.isYou ? 'bg-mint' : 'bg-white'}`}>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  e.isYou ? 'bg-teal text-white' : e.rank === 1 ? 'bg-navy text-white' : 'bg-gray-100 text-navy'
                }`}
              >
                {e.rank}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-navy">
                  {e.name}
                  {e.area && <span className="font-normal text-gray-500"> · {e.area}</span>}
                  {e.isYou && (
                    <span className="ml-2 inline-block rounded-full bg-teal px-2 py-0.5 align-middle text-[11px] font-bold uppercase text-white">
                      You
                    </span>
                  )}
                </p>
                <div className="mt-2 h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${e.isYou ? 'bg-teal' : 'bg-navy/30'}`}
                    style={{ width: `${Math.max(2, Math.round((e.reviews / max) * 100))}%` }}
                  />
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-bold text-navy">{n(e.reviews)}</p>
                <p className="text-xs text-gray-500">{e.rating != null ? `${e.rating.toFixed(1)}★ · reviews` : 'reviews'}</p>
              </div>
            </li>
            ),
          )}
        </ol>
        {you && c.yourRank && (
          <p className="mt-3 text-sm text-gray-600">
            Google lists you <span className="font-semibold text-navy">#{c.yourRank}</span> in its results for this
            search. More reviews help you show up higher.
          </p>
        )}
        {!you && (
          <p className="mt-3 text-sm text-gray-600">
            Your business isn&apos;t in Google&apos;s top 20 results for this search, so customers searching this way
            may not see you at all.
          </p>
        )}
      </section>

      {/* Goal */}
      <div className="mt-8 rounded-2xl bg-navy text-white p-6 md:p-8">
        {you && c.nextUp && c.boardRank ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal">Your next goal</p>
            <p className="mt-2 text-2xl md:text-3xl font-bold leading-snug">
              {n(c.nextUp.reviewsToPass)} more review{c.nextUp.reviewsToPass === 1 ? '' : 's'} moves you up to #
              {c.boardRank - 1}, past {clean(c.nextUp.name)}.
            </p>
            {c.boardRank > 2 && (
              <p className="mt-3 text-white/80">
                #1 {clean(leader.name)} has {n(leader.reviews)} reviews. Every job you finish is a chance to close
                that gap.
              </p>
            )}
            {exampleWeeks(c.nextUp.reviewsToPass) <= MAX_EXAMPLE_WEEKS ? (
              <p className="mt-4 text-sm text-white/60">
                Example: if {EXAMPLE_REVIEWS_PER_WEEK} customers a week leave a review, you&apos;d pass{' '}
                {clean(c.nextUp.name)} in {weeksLabel(exampleWeeks(c.nextUp.reviewsToPass))}.
              </p>
            ) : (
              <p className="mt-4 text-white/80">
                Fastest way to close a big gap: text your review link to past customers too, right from your own phone.
                Every happy customer you never asked is a review waiting to happen.
              </p>
            )}
          </>
        ) : you && isFirst ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal">You&apos;re #1</p>
            <p className="mt-2 text-2xl md:text-3xl font-bold leading-snug">Keep the lead.</p>
            <p className="mt-3 text-white/80">
              Customers trust recent reviews. A steady stream of new 5-star reviews keeps you on top and keeps your
              rating fresh.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal">Your next goal</p>
            <p className="mt-2 text-2xl md:text-3xl font-bold leading-snug">Get on the board.</p>
            <p className="mt-3 text-white/80">
              More recent Google reviews help customers find you and choose you over the businesses above.
            </p>
          </>
        )}
        {you && c.topRating != null && you.rating != null && you.rating < c.topRating && (
          <p className="mt-3 text-white/80">Fresh 5-star reviews also lift your {you.rating.toFixed(1)}★ average.</p>
        )}
      </div>

      <HowItWorks />
      <Cta />
      <p className="mt-8 text-xs text-gray-500">
        Data from Google: the top {total} results for “{c.query}”. Google may list more businesses further down.
        Ratings and review counts are live and can change. Any weekly pace shown is an example, not a prediction.
      </p>
    </div>
  );
}

function Stat({ label, value, sub, highlight = false }: { label: string; value: string; sub: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl p-4 ${highlight ? 'bg-teal text-white' : 'bg-gray-50 border border-gray-200'}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide ${highlight ? 'text-white/80' : 'text-gray-500'}`}>
        {label}
      </p>
      <p className={`mt-1 text-2xl md:text-3xl font-bold ${highlight ? 'text-white' : 'text-navy'}`}>{value}</p>
      <p className={`mt-1 text-xs ${highlight ? 'text-white/80' : 'text-gray-500'}`}>{sub}</p>
    </div>
  );
}

/** Same wording and icons as the homepage value props (lib/constants.ts). */
function HowItWorks() {
  return (
    <section className="mt-10" aria-labelledby="how-title">
      <h2 id="how-title" className="text-xl md:text-2xl font-bold text-navy">
        How Nudgli protects and grows your Google reviews
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {VALUE_PROPOSITIONS.map((v) => (
          <li key={v.title} className="rounded-2xl border border-gray-200 bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-teal" aria-hidden="true">
              <Icon name={v.icon} size={20} />
            </span>
            <p className="mt-3 font-semibold text-navy">{v.title}</p>
            <p className="mt-1 text-sm text-gray-600 leading-relaxed">{v.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Cta() {
  return (
    <div className="mt-8 rounded-2xl bg-mint p-6 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1">
        <p className="text-lg font-bold text-navy">See which of your reviews may break Google&apos;s rules</p>
        <p className="text-gray-600">Your first check is free. Then $4.99/month after a 7-day free trial.</p>
      </div>
      <AppStoreBadge />
    </div>
  );
}
