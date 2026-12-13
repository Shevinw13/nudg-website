// Full how-to video (built in the app repo: marketing/tutorial). Chapter times match
// public/videos/how-to/chapters.vtt; `seconds` lands just inside each chapter's title card.
export const HOW_TO_VIDEO = {
  src: '/videos/how-to/nudgli-how-to.mp4',
  poster: '/videos/how-to/poster.jpg',
  captions: '/videos/how-to/captions.vtt',
  chapters: '/videos/how-to/chapters.vtt',
  length: '5:50',
};

export interface HowToChapter {
  title: string;
  label: string;
  seconds: number;
}

export const HOW_TO_CHAPTERS: HowToChapter[] = [
  { title: 'Create your account', label: '0:11', seconds: 10.3 },
  { title: 'Connect Google', label: '1:00', seconds: 59.1 },
  { title: 'Turn on texting', label: '1:33', seconds: 92.2 },
  { title: 'Send a request', label: '1:58', seconds: 117.9 },
  { title: 'What customers see', label: '2:40', seconds: 159.0 },
  { title: 'Inbox', label: '3:05', seconds: 184.5 },
  { title: 'Customers', label: '3:30', seconds: 209.7 },
  { title: 'QR code', label: '3:43', seconds: 222.2 },
  { title: 'Review Shield', label: '3:51', seconds: 230.1 },
  { title: 'Home & results', label: '4:50', seconds: 289.5 },
  { title: 'Settings', label: '5:00', seconds: 299.2 },
  { title: 'How to be successful', label: '5:12', seconds: 311.7 },
];
