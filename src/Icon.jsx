const paths = {
  upRight: 'M5 19 19 5M5 5h14v14',
  right: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  menu: 'M4 8h16M4 16h16',
  close: 'm6 6 12 12M18 6 6 18',
  home: 'm3 11 9-7 9 7v9H3zM9 20v-6h6v6',
  building: 'M4 21h16M6 21V3h12v18M10 7h.01M14 7h.01M10 11h.01M14 11h.01M10 15h.01M14 15h.01M10 21v-3h4v3',
  hospitality: 'M3 18h18M5 15a7 7 0 1 1 14 0H5Zm7-8V5',
  armchair: 'M5 10V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M6 15v-3a2 2 0 1 0-4 0q0 1.5 1.5 2v3a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3Q22 13.5 22 12a2 2 0 0 0-4 0v3Q12 14 6 15ZM6 19l-1 3m13-3 1 3',
  tag: 'M3 13L13 3h7a1 1 0 0 1 1 1v7L11 21a1.5 1.5 0 0 1-2 0l-6-6a1.5 1.5 0 0 1 0-2ZM18 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  person: 'M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 22a9 9 0 0 1 18 0Z',
  calendarCheck: 'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18M9 15l2 2 4-4',
  layers: 'm12 4 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 17l9 5 9-5',
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
