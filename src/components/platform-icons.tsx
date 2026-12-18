type IconProps = { className?: string };

export function SpotifyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.38-1.32 9.78-.66 13.5 1.62.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
    </svg>
  );
}

export function AppleMusicIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.6 2.2 9.1 3.9c-.6.1-1.1.7-1.1 1.3v10.1a3.3 3.3 0 0 0-1.6-.4C4.5 14.9 3 16.2 3 17.9s1.5 3 3.4 3 3.4-1.3 3.4-3V9.2l7.4-1.5v5.8a3.3 3.3 0 0 0-1.6-.4c-1.9 0-3.4 1.3-3.4 3s1.5 3 3.4 3 3.4-1.3 3.4-3V3.5c0-.9-.7-1.5-1.4-1.3z" />
    </svg>
  );
}

export function DeezerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <rect x="1" y="17" width="4.2" height="3" rx="0.4" />
      <rect x="6.6" y="17" width="4.2" height="3" rx="0.4" />
      <rect x="6.6" y="13" width="4.2" height="3" rx="0.4" />
      <rect x="12.2" y="17" width="4.2" height="3" rx="0.4" />
      <rect x="12.2" y="13" width="4.2" height="3" rx="0.4" />
      <rect x="12.2" y="9" width="4.2" height="3" rx="0.4" />
      <rect x="17.8" y="17" width="4.2" height="3" rx="0.4" />
      <rect x="17.8" y="13" width="4.2" height="3" rx="0.4" />
      <rect x="17.8" y="9" width="4.2" height="3" rx="0.4" />
      <rect x="17.8" y="5" width="4.2" height="3" rx="0.4" />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

export function TidalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="m4 8 4 4-4 4-4-4 4-4zm8 0 4 4-4 4-4-4 4-4zm8 0 4 4-4 4-4-4 4-4zm-8 8 4 4-4 4-4-4 4-4z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function AmazonMusicIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 14V5l9-1.5v8.5" />
      <circle cx="6.8" cy="14" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <path d="M3 18.5c5.5 3 12.5 3 18 0" />
      <path d="m18.5 17.2 2.6 1.3-1 2.6" />
    </svg>
  );
}
