/* The site's one source of truth for the brand, the reel and the prices.
   Sample figures on clips are illustration — a mockup of a post, not a claim
   about a real client. Prices and turnaround are the owner's to confirm. */

/* There is no studio name. The site is one freelancer, so the brand IS his
   name, and every line of copy that would otherwise name a company says
   Ashish instead. */
export const BRAND = {
  name: 'Ashish Kamal',
  owner: 'Ashish Kamal',
  tagline: 'Short-form cuts for people who post for a living — cut by Ashish himself, 24–48 hours after you send the clips.',
  email: 'hello@ashishkamal.live',
  landline: '+91 01507357075',
  landlineHref: '+911507357075',
  instagram: 'https://www.instagram.com/ix.axh.25/',
  /* Optional WhatsApp number in international digits only (e.g. '919876543210').
     When filled in, WhatsApp quick-chat buttons appear automatically. */
  whatsapp: '',
  /* Fill this in with the channel URL once the channel's address is known —
     left as the bare host it only sent visitors to YouTube's home page. */
  youtube: '',
}

export type Clip = {
  slug: string
  title: string
  platform: 'Reels' | 'YouTube'
  poster: string
  /* optional: the cut itself, as a hosted MP4 if you ever have a direct file
     address. Left out, the card shows the still only. */
  video?: string
  /* Optional YouTube video ID; renders the official embedded player in-site. */
  embed?: string
  /* Original link retained for clips without an embeddable player. */
  link?: string
  alt: string
  width: number
  height: number
  caption: string
  format: string
  creator: string
}

/* The reel holds each piece's still and cut. `embed` plays in place; `link`
   opens the same video as a fallback if a browser refuses the frame. `title`
   uses the owner's wording. */

/* In-site playback uses local MP4s via `video`. Current entries have watch-page
   links and poster stills; watch URLs cannot be played as media files. */
export const clips: Clip[] = [
  {
    slug: 'cinematic-edit',
    title: 'INTERCUT — Meet the Crew',
    platform: 'Reels',
    poster: '/images/card-clip-09.jpg',
    alt: 'Crew member sitting cross-legged on a sofa in a striped shirt and green sneakers, opening a notebook under warm studio lighting',
    width: 1024,
    height: 1024,
    caption: 'Vertical Short, cut for the feed',
    format: '9:16',
    creator: 'Clip 01',
    embed: '_zLL1DFbFaE',
    link: 'https://youtube.com/shorts/_zLL1DFbFaE',
  },
  {
    slug: 'intercut-behind-the-scenes',
    title: 'INTERCUT — Behind the Scenes',
    platform: 'YouTube',
    poster: '/images/intercut-bts-thumbnail.webp',
    alt: 'A 3x3 behind-the-scenes collage from an Intercut Studios shoot labelled UNSEEN INTERCUT PROCESS, showing crew members filming with cameras, a clapperboard, a ukulele, and night street shots',
    width: 1920,
    height: 1080,
    caption: 'Behind the scenes with the Intercut crew',
    format: '16:9',
    creator: 'Clip 02',
    embed: '8iga15maoPY',
    link: 'https://youtu.be/8iga15maoPY',
  },
  {
    slug: 'talking-head-2',
    title: 'Talking head video',
    platform: 'Reels',
    poster: '/images/card-talking-head-take.webp',
    alt: 'A creator mid-sentence in a talking-head take, framed vertically with curtains behind them',
    width: 318,
    height: 562,
    caption: 'One take, kept moving',
    format: '9:16',
    creator: 'Clip 03',
    embed: 'dD5yf9xZlkI',
    link: 'https://www.youtube.com/watch?v=dD5yf9xZlkI',
  },
  {
    slug: 'gaming-video-intro',
    title: 'Gaming video intro edit',
    platform: 'YouTube',
    poster: '/images/gaming-intro-thumbnail.webp',
    alt: 'Gaming video intro thumbnail showing a creator comparing Grand Theft Auto V and VI',
    width: 1920,
    height: 1080,
    caption: 'Gaming video intro edit',
    format: '16:9',
    creator: 'Clip 04',
    embed: 'Ainfjfkhlb0',
    link: 'https://www.youtube.com/watch?v=Ainfjfkhlb0',
  },
  {
    slug: 'talking-head-1',
    title: 'Talking head video',
    platform: 'Reels',
    poster: '/images/card-talking-head-split.webp',
    alt: 'Split screen from a talking-head edit: the finished cut beside a raw take, with the editing timeline below',
    width: 321,
    height: 570,
    caption: 'Edited beside raw, timeline and all',
    format: '9:16',
    creator: 'Clip 05',
    embed: 'T5s9Sh0WcOM',
    link: 'https://www.youtube.com/watch?v=T5s9Sh0WcOM',
  },
  {
    slug: 'yt-intro-1',
    title: 'Long YT Video Intro',
    platform: 'YouTube',
    poster: '/images/card-yt-intro-before-after.webp',
    alt: 'A vertical before-and-after frame: the presenter at their desk above a cartoon avatar version of the same shot',
    width: 321,
    height: 568,
    caption: 'Title card on the first beat',
    format: '9:16',
    creator: 'Clip 06',
    embed: 'LNtEzclAoNI',
    link: 'https://www.youtube.com/watch?v=LNtEzclAoNI',
  },
  {
    slug: 'long-yt-intro',
    title: 'Long YT video Intro',
    platform: 'YouTube',
    poster: '/images/card-clip-05.webp',
    alt: 'The long YouTube intro\'s thumbnail: Ashish at the desk on the left, three vertical Reel frames beside him, and the words HIRING VIDEO EDITORS across the bottom',
    width: 1280,
    height: 720,
    caption: 'Shot vertical, cut for the long watch',
    format: '16:9',
    creator: 'Clip 07',
    embed: 'TTvIX0M-uFQ',
    link: 'https://www.youtube.com/watch?v=TTvIX0M-uFQ',
  },
  {
    slug: 'gaming-video-intro-clip-08',
    title: 'Gaming video Intro',
    platform: 'YouTube',
    poster: '/images/clip-eight-gaming-thumbnail.webp',
    alt: 'Gaming intro thumbnail comparing raw presenter footage with a grayscale gameplay edit labelled WASTED',
    width: 323,
    height: 570,
    caption: 'Raw footage, edited into a gaming short',
    format: '9:16',
    creator: 'Clip 08',
    embed: '89y8ZcP8gSA',
    link: 'https://www.youtube.com/watch?v=89y8ZcP8gSA',
  },
  {
    slug: 'gaming-intro',
    title: 'Gaming video intro before after',
    platform: 'YouTube',
    poster: '/images/gaming-intro-before-after.webp',
    alt: 'Before-and-after gaming edit: raw footage of a presenter above a bright edited gaming scene',
    width: 1080,
    height: 1920,
    caption: 'Raw footage, reworked into a gaming intro',
    format: '9:16',
    creator: 'Clip 09',
    embed: 'FSDWx2ua96o',
    link: 'https://www.youtube.com/watch?v=FSDWx2ua96o',
  },
]

export const services = [
  {
    id: 'shorts' as const,
    name: 'YouTube Shorts',
    body: 'Hook-driven edits sized and framed for Shorts — the first second earns the next thirty.',
    resolves: 'A cold open from the strongest five seconds of your footage.',
  },
  {
    id: 'reels' as const,
    name: 'Instagram Reels',
    body: 'Trend-aware edits with captions, pacing and hooks built for Reels reach and saves.',
    resolves: 'Captions that hold a muted viewer to the end.',
  },
  {
    id: 'tiktok' as const,
    name: 'TikTok Videos',
    body: 'Fast-cut edits built around trending sounds, formats and native behaviours.',
    resolves: 'A cut that lands on the beat, not after it.',
  },
]

export const plans = [
  {
    name: 'Starter',
    price: '—',
    cadence: 'per month',
    summary: 'One long recording, turned into a week of vertical posts.',
    features: ['4 short-form edits a month', '48-hour turnaround', '1 revision round per video', 'Captions burned in', 'Any aspect ratio or format'],
    featured: false,
  },
  {
    name: 'Growth',
    price: '—',
    cadence: 'per month',
    summary: 'The most common place to start once you post weekly.',
    features: ['12 short-form edits a month', '24-hour turnaround', '2 revision rounds per video', 'Hook options, three per post', 'Exports in any ratio or format', 'A shared project board'],
    featured: true,
  },
  {
    name: 'Pro',
    price: '—',
    cadence: 'per month',
    summary: 'Several accounts, or a daily posting rhythm.',
      features: ['24 short-form edits a month', 'Same-day rush available', 'Unlimited small revisions', 'Separate folder per account', 'Content calendar planning', 'I cut every video myself'],
    featured: false,
  },
]

export const editingTools = [
  'Adobe Premiere Pro',
  'After Effects',
  'Color Grading',
  'Sound Design',
  'Hand-timed Captions',
  'Any Ratio / Format',
]

export type Testimonial = {
  quote: string
  author: string
  role: string
}

/* Add real client quotes here when ready; the Testimonials section stays hidden while empty. */
export const testimonials: Testimonial[] = []

export const faqs = [
  {
    q: 'How do I send you raw footage?',
    a: 'Share a Google Drive, Dropbox, or WeTransfer folder with the raw clips, any references you like, and your deadline. Once we agree on the edit, I pull everything from that link and upload the finished cut back to the same folder or a review link.',
  },
  {
    q: 'What aspect ratios and video formats do you edit?',
    a: 'Any aspect ratio and any format — vertical, square, widescreen, ultrawide, or custom specs tailored to the platform or screen you are posting on.',
  },
  {
    q: 'How fast is turnaround?',
    a: 'Standard turnaround is 24–48 hours for single cuts. Monthly slots keep a dedicated slot open for faster turnaround once we get into a rhythm.',
  },
  {
    q: 'How many revision rounds are included?',
    a: 'Single video edits include 1 revision round, and monthly slots include 2 revision rounds per video so pacing, text, and audio land exactly how you want them.',
  },
  {
    q: 'Do you edit every video yourself?',
    a: 'Yes. There is no middle layer or outsourcing — the person you message on WhatsApp, Instagram, or email is the same editor cutting your footage.',
  },
  {
    q: 'How do payments and pricing work?',
    a: 'Send a quick note with how much footage you have, the format, and how often you post. I confirm the exact quote and invoice details directly in the reply before any work starts.',
  },
  {
    q: 'Do you add captions, music, and sound effects?',
    a: 'Yes — hand-timed captions, pacing cuts, sound design, and music matching are part of the edit. Let me know if you prefer a specific track or platform-native audio.',
  },
]
