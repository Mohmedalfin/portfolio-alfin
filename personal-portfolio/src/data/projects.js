import relayCover from '../assets/images/projects/relay-cover.svg';
import relayArchitecture from '../assets/images/projects/relay-architecture.svg';
import relaySchema from '../assets/images/projects/relay-schema.svg';
import stocklineCover from '../assets/images/projects/stockline-cover.svg';
import stocklineArchitecture from '../assets/images/projects/stockline-architecture.svg';
import stocklineSchema from '../assets/images/projects/stockline-schema.svg';
import queuewellCover from '../assets/images/projects/queuewell-cover.svg';
import queuewellArchitecture from '../assets/images/projects/queuewell-architecture.svg';
import queuewellSchema from '../assets/images/projects/queuewell-schema.svg';
import ledgerlyCover from '../assets/images/projects/ledgerly-cover.svg';
import ledgerlyArchitecture from '../assets/images/projects/ledgerly-architecture.svg';
import ledgerlySchema from '../assets/images/projects/ledgerly-schema.svg';
import beaconCover from '../assets/images/projects/beacon-cover.svg';
import beaconArchitecture from '../assets/images/projects/beacon-architecture.svg';

// Order of the filters. A category that is not listed here is added after them.
export const projectCategories = ['API', 'Web App', 'Infrastructure'];

// Fictional projects with self-made diagrams. `beacon` is deliberately sparse to exercise empty fields.
export const projects = [
  {
    slug: 'relay',
    title: 'Relay',
    category: 'Web App',
    year: 2026,
    featured: true,
    order: 1,
    summary: 'A realtime helpdesk where ticket changes reach agents without a refresh.',
    cover: { src: relayCover, alt: 'Relay cover diagram', width: 1000, height: 1000 },
    theme: { background: '#2f3b34' },
    overview: 'Placeholder overview: a ticketing tool for a support team that works from one shared queue.',
    problem: 'Agents refreshed the page to see changes and sometimes answered the same ticket twice.',
    role: 'Backend developer',
    responsibilities: ['Designed the ticket API', 'Built the realtime event layer', 'Wrote the deployment notes'],
    stack: ['PHP', 'Laravel', 'Redis', 'WebSocket'],
    documentation: [
      {
        title: 'Event flow',
        body: 'Every change is stored first, then published, so a dropped connection loses nothing.',
        image: { src: relayArchitecture, alt: 'Relay architecture: client, API, queue and socket', width: 1600, height: 1000 },
        code: 'curl -X POST https://example.com/api/tickets/42/reply -H "Content-Type: application/json" -d \'{"body":"On it"}\'\n201 Created',
      },
    ],
    gallery: [
      { src: relaySchema, alt: 'Relay data model', width: 1600, height: 1000, caption: 'The main tables and the keys between them.' },
    ],
    outcomes: [
      { value: '< 1 s', label: 'from reply to screen' },
      { value: '0', label: 'duplicate replies in testing' },
    ],
    links: { live: 'https://example.com/relay', repo: 'https://example.com/relay-repo' },
  },
  {
    slug: 'stockline',
    title: 'Stockline',
    category: 'API',
    year: 2025,
    featured: true,
    order: 2,
    summary: 'An inventory sync API that keeps several sales channels in agreement.',
    cover: { src: stocklineCover, alt: 'Stockline cover diagram', width: 1000, height: 1000 },
    theme: { background: '#3a3245' },
    overview: 'Placeholder overview: one source of truth for stock across a shop and two marketplaces.',
    problem: 'Stock numbers drifted apart and items were sold after they ran out.',
    role: 'API developer',
    responsibilities: ['Modelled stock movements', 'Built idempotent sync endpoints'],
    stack: ['Node.js', 'PostgreSQL', 'Docker'],
    documentation: [
      {
        title: 'Idempotency',
        body: 'Each request carries a key, so retries never move stock twice.',
        code: 'PUT /stock/{sku}\nIdempotency-Key: 9f2c',
      },
    ],
    gallery: [
      { src: stocklineArchitecture, alt: 'Stockline architecture diagram', width: 1600, height: 1000, caption: 'How the parts talk to each other.' },
      { src: stocklineSchema, alt: 'Stockline data model', width: 1600, height: 1000, caption: 'The main tables and the keys between them.' },
    ],
    outcomes: [
      { value: '3', label: 'channels kept in sync' },
      { value: '100%', label: 'of movements traceable' },
    ],
    links: { live: null, repo: 'https://example.com/stockline-repo' },
  },
  {
    slug: 'queuewell',
    title: 'Queuewell',
    category: 'Infrastructure',
    year: 2025,
    featured: true,
    order: 3,
    summary: 'A small job runner with retries, backoff and a readable dashboard.',
    cover: { src: queuewellCover, alt: 'Queuewell cover diagram', width: 1000, height: 1000 },
    theme: { background: '#7a3f28' },
    overview: 'Placeholder overview: background jobs for projects too small for a full message platform.',
    problem: 'Failed jobs disappeared silently.',
    role: 'Developer',
    responsibilities: ['Wrote the worker process', 'Added retry and dead-letter handling'],
    stack: ['Node.js', 'Redis', 'Docker'],
    documentation: [
      {
        title: 'Retry policy',
        body: 'Backoff doubles after each failure; after five attempts the job is parked.',
      },
    ],
    gallery: [
      { src: queuewellArchitecture, alt: 'Queuewell architecture diagram', width: 1600, height: 1000, caption: 'How the parts talk to each other.' },
      { src: queuewellSchema, alt: 'Queuewell data model', width: 1600, height: 1000, caption: 'The main tables and the keys between them.' },
    ],
    outcomes: [
      { value: '5', label: 'retries before parking' },
    ],
    links: { live: null, repo: null },
  },
  {
    slug: 'ledgerly',
    title: 'Ledgerly',
    category: 'Web App',
    year: 2024,
    featured: true,
    order: 4,
    summary: 'Simple bookkeeping for small organisations, with an audit trail.',
    cover: { src: ledgerlyCover, alt: 'Ledgerly cover diagram', width: 1000, height: 1000 },
    theme: { background: '#23344a' },
    overview: 'Placeholder overview: income, spending and monthly reports for a volunteer-run group.',
    problem: 'Records lived in several spreadsheets that rarely matched.',
    role: 'Full-stack developer',
    responsibilities: ['Designed the double-entry schema', 'Built reports and exports'],
    stack: ['PHP', 'Laravel', 'PostgreSQL'],
    documentation: [
      {
        title: 'Audit trail',
        body: 'Entries are never edited; a correction is a new entry that points to the old one.',
      },
    ],
    gallery: [
      { src: ledgerlyArchitecture, alt: 'Ledgerly architecture diagram', width: 1600, height: 1000, caption: 'How the parts talk to each other.' },
      { src: ledgerlySchema, alt: 'Ledgerly data model', width: 1600, height: 1000, caption: 'The main tables and the keys between them.' },
    ],
    outcomes: [
      { value: '1', label: 'place for every record' },
    ],
    links: { live: 'https://example.com/ledgerly', repo: null },
  },
  {
    slug: 'beacon',
    title: 'Beacon',
    category: 'Infrastructure',
    year: 2024,
    featured: false,
    order: 5,
    summary: 'Uptime checks that alert once, clearly.',
    cover: { src: beaconCover, alt: 'Beacon cover diagram', width: 1000, height: 1000 },
    theme: { background: '#4d4630' },
    overview: 'Placeholder overview: a tiny monitor for a handful of services.',
    problem: '',
    role: 'Developer',
    responsibilities: ['Built the checker'],
    stack: ['Node.js', 'Docker'],
    documentation: [],
    gallery: [
      { src: beaconArchitecture, alt: 'Beacon architecture diagram', width: 1600, height: 1000, caption: 'How the parts talk to each other.' },
    ],
    outcomes: [],
    links: { live: null, repo: null },
  },
];
