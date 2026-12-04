const paths = {
  study: 'M2 9l10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7',
  documents: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h6',
  chat: 'M21 11a8 8 0 0 1-8 8H4l1.8-3.5A8 8 0 1 1 21 11ZM8 11h8m-8 3h5',
  left: 'm15 18-6-6 6-6',
  right: 'm9 18 6-6-6-6',
  pause: 'M9 5v14m6-14v14',
  play: 'm8 5 12 7-12 7V5Z',
  school: 'M3 21h18M5 21V10l7-6 7 6v11m-9 0v-6h4v6m-3-11h2',
  factory: 'M3 21V10l6 3V9l6 3V4h4l2 17H3Zm4-4h1m3 0h1m3 0h1',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  car: 'M3 15v4h2v-2h14v2h2v-4l-2-2-2-5H7l-2 5-2 2Zm2-2h14m-12 2h2m6 0h2',
  tools: 'm14 7 3 3 4-4a6 6 0 0 1-8 8l-6 7a2 2 0 0 1-3-3l7-6a6 6 0 0 1 8-8l-5 3Z',
  metal: 'm12 3 9 5v8l-9 5-9-5V8l9-5Zm9 5-9 5-9-5m9 5v8m-4-2v-8',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  phone: 'M7 3H4l-1 3a15 15 0 0 0 15 15l3-1v-3l-5-2-2 2a12 12 0 0 1-7-7l2-2-2-5Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
} as const

export function SiteIcon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

