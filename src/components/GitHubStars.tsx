import { useEffect, useState } from 'react';
import { GITHUB_REPO, GITHUB_URL } from '../site.config';
import { GITHUB_MARK } from './githubMark';

// The count comes from GitHub's public API, which allows 60 unauthenticated
// requests an hour per visitor's address. One request per visit, kept for an
// hour in sessionStorage, stays far inside that. If it fails, the button
// still links to the repository and simply shows no number.
const CACHE_KEY = `gh-stars:${GITHUB_REPO}`;
const CACHE_MS = 60 * 60 * 1000;

function cachedStars(): number | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { n, at } = JSON.parse(raw) as { n: number; at: number };
    return Date.now() - at < CACHE_MS && Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

/** 3 -> "3", 1234 -> "1.2k", 72000 -> "72k". */
function formatStars(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k < 10 ? k.toFixed(1).replace(/\.0$/, '') : Math.round(k)}k`;
}

function useStarCount(): number | null {
  const [stars, setStars] = useState<number | null>(cachedStars);
  useEffect(() => {
    if (stars !== null) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: { accept: 'application/vnd.github+json' },
      signal: ctrl.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((repo: { stargazers_count?: unknown } | null) => {
        const n = repo?.stargazers_count;
        if (typeof n !== 'number') return;
        setStars(n);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ n, at: Date.now() }));
        } catch {
          /* storage full or blocked: the count just is not kept */
        }
      })
      .catch(() => {
        /* offline, rate-limited or aborted: no number */
      });
    return () => ctrl.abort();
  }, [stars]);
  return stars;
}

/** The nav's GitHub button: GitHub's mark and the repository's star count. */
export default function GitHubStars({ className = 'nav-github' }: { className?: string }) {
  const stars = useStarCount();
  const label = stars === null ? 'Mochiii on GitHub' : `Mochiii on GitHub, ${stars} ${stars === 1 ? 'star' : 'stars'}`;
  return (
    <a href={GITHUB_URL} className={className} aria-label={label} title="Star Mochiii on GitHub" rel="noreferrer noopener" target="_blank">
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
        <path d={GITHUB_MARK} fill="currentColor" />
      </svg>
      <span className="nav-github-count" aria-hidden="true">
        {stars === null ? 'GitHub' : formatStars(stars)}
      </span>
    </a>
  );
}
