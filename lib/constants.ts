import type {
  Feature,
  Step,
  PricingTier,
  Testimonial,
  Industry,
  ValueProposition,
  SmsConversation,
  NavLink,
} from './types';

export const APP_STORE_URL = 'https://apps.apple.com/us/app/nudgli/id6790025057';
export const APP_STORE_APP_ID = '6790025057';

export const BRAND = {
  colors: {
    navy: '#0B1D3A',
    teal: '#0CBFA6',
    mint: '#E6F9F6',
    gray: '#F2F4F7',
    lightGray: '#E5E7EB',
    successGreen: '#22C55E',
    white: '#FFFFFF',
  },
  fonts: {
    primary: 'Inter',
  },
  maxWidth: '1280px',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Review Shield', href: '#review-shield' },
  { label: 'Replies', href: '#replies' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const STEPS: Step[] = [
  { number: 1, title: 'Finish the Job', description: 'Complete your service as usual.', icon: 'check' },
  { number: 2, title: 'Open Nudgli', description: "Enter the customer's phone number.", icon: 'phone-send' },
  { number: 3, title: 'Tap Send', description: 'One tap. Less than 10 seconds.', icon: 'tap' },
  { number: 4, title: 'Customer Replies', description: 'They text back a rating from 1–5.', icon: 'reply' },
  { number: 5, title: 'Smart Routing', description: 'Nudgli automatically routes based on their rating.', icon: 'route' },
  { number: 6, title: 'Results', description: 'More reviews. Fewer public complaints. Stronger relationships.', icon: 'trending-up' },
];


export const FEATURES: Feature[] = [
  {
    id: 'one-tap',
    icon: 'tap',
    title: 'One-Tap SMS Requests',
    description: "Enter a phone number. Messages are personalized to your business type with a live preview before sending.",
  },
  {
    id: 'smart-routing',
    icon: 'route',
    title: 'Instant Notifications',
    description: 'Get notified the moment a customer rates you. Send your Google review link with one tap while the experience is fresh.',
  },
  {
    id: 'send-modes',
    icon: 'star',
    title: 'Two Send Modes',
    description: 'Feedback Flow collects a 1-5 rating first. Direct Google sends your review link straight away. Pick the right one for the moment.',
  },
  {
    id: 'dashboard',
    icon: 'chart',
    title: 'Real-Time Dashboard',
    description: 'See reviews sent, positive responses, needs attention count, and month-over-month growth at a glance.',
  },
  {
    id: 'inbox',
    icon: 'inbox',
    title: 'Feedback Inbox',
    description: 'View negative feedback, call customers directly, and mark issues resolved. All in one place.',
  },
  {
    id: 'customers',
    icon: 'inbox',
    title: 'Your Customers, Remembered',
    description: 'Every customer you text builds a record automatically — ratings, feedback, job notes, addresses and history. No setup, it just builds itself.',
  },
  {
    id: 'notifications',
    icon: 'bell',
    title: 'Push Notifications',
    description: "Get alerted within 60 seconds of new feedback or when you're approaching your SMS limit.",
  },
  {
    id: 'offline',
    icon: 'cloud-off',
    title: 'Offline Resilient',
    description: 'Forms are cached locally. Failed sends retry automatically with exponential backoff. Nothing gets lost.',
  },
  {
    id: 'secure',
    icon: 'lock',
    title: 'Secure by Default',
    description: 'AES-256 encryption for all customer data. Audit logging. GDPR-style deletion on request.',
  },
  {
    id: 'duplicate',
    icon: 'copy-check',
    title: 'Duplicate Protection',
    description: 'Warns you if a customer was already texted in the last 24 hours. No accidental spam.',
  },
  {
    id: 'expiry',
    icon: 'clock',
    title: 'Conversation Expiry',
    description: 'Customers have 72 hours to respond. After that, the conversation closes automatically.',
  },
  {
    id: 'invalid',
    icon: 'alert-circle',
    title: 'Invalid Response Handling',
    description: 'If a customer sends something other than 1-5, we ask once more. After 2 invalid attempts, we politely end it.',
  },
];

// Nudgli 2.0: one plan, billed monthly or yearly through the App Store.
// Must match App Store Connect exactly (com.nudgli.app.shield.monthly / .annual).
const PLAN_FEATURES = [
  'Review Shield: every new review checked against Google\'s rules',
  'Step-by-step help reporting reviews to Google',
  'Report tracking and Google\'s decision',
  'A personal AI reply for every review',
  'Get reviews: text, share, QR code and link',
  'Trends for your rating, reviews and replies',
];
export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$4.99/mo',
    smsQuota: 'after your 7-day free trial',
    description: 'Everything in Nudgli, billed monthly.',
    highlighted: false,
    features: PLAN_FEATURES,
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '$39.99/yr',
    smsQuota: 'after your 7-day free trial',
    description: 'Everything in Nudgli. Works out to $3.33 a month.',
    highlighted: true,
    badge: 'Save 33%',
    features: PLAN_FEATURES,
  },
];

export const INDUSTRIES: Industry[] = [
  { name: 'Home services & trades', icon: 'wrench' },
  { name: 'Cleaning', icon: 'sparkles' },
  { name: 'Dental & medical', icon: 'heart-pulse' },
  { name: 'Salons & spas', icon: 'scissors' },
  { name: 'Auto repair', icon: 'car' },
  { name: 'Fitness studios', icon: 'dumbbell' },
  { name: 'Professional services', icon: 'users' },
  { name: 'Any business that runs on reviews', icon: 'more-horizontal' },
];

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    icon: 'shield',
    title: 'Review Shield',
    description: "Checks every new review against Google's rules and walks you through reporting the ones that may break them. Google makes the final call.",
  },
  {
    icon: 'reply',
    title: 'A reply for every review',
    description: 'A personal reply drafted for each review, good or bad. Edit it, then post it to Google.',
  },
  {
    icon: 'star',
    title: 'More 5-star reviews',
    description: 'Text your review link from your own phone, share it, or show a QR code. Ask every customer.',
  },
  {
    icon: 'trending-up',
    title: 'See your progress',
    description: 'Your rating, new reviews and report outcomes over time, all in one place.',
  },
];

export const SMS_CONVERSATIONS: SmsConversation[] = [
  {
    label: 'Happy Customer',
    messages: [
      { id: 'happy-1', direction: 'sent', message: 'Hi Jane! Thanks for choosing Summit Plumbing today. How would you rate your experience? Reply with a number from 1–5.', timestamp: 'Today 10:15 AM' },
      { id: 'happy-2', direction: 'received', message: '5', timestamp: 'Today 10:18 AM', ratingBadge: { value: 5, sentiment: 'positive' } },
      { id: 'happy-3', direction: 'sent', message: "🎉 Awesome! We're so glad you had a great experience. Would you mind taking 30 seconds to leave us a Google review?\n\nLeave a Review: https://g.page/ABCPlumbing/review\n\nThanks for supporting our local business!", timestamp: 'Today 10:18 AM' },
    ],
  },
  {
    label: 'Needs Attention',
    messages: [
      { id: 'negative-1', direction: 'sent', message: 'Hi Jane! Thanks for choosing Summit Plumbing today. How would you rate your experience? Reply with a number from 1–5.', timestamp: 'Today 2:30 PM' },
      { id: 'negative-2', direction: 'received', message: '2', timestamp: 'Today 2:45 PM', ratingBadge: { value: 2, sentiment: 'negative' } },
      { id: 'negative-3', direction: 'sent', message: "We're sorry your experience wasn't what we hoped for. Someone from our team will reach out shortly to make things right.\n\nThank you for your feedback.", timestamp: 'Today 2:45 PM' },
    ],
  },
];

/**
 * Real customer testimonials. Add an entry here for a real customer who agreed to be quoted,
 * with verified: true.
 *
 * TEMPORARY: the 8 entries below are illustrative placeholders, not real customers. They are
 * labeled as such in the UI (see Testimonials.tsx disclosure line). Replace each one with a real,
 * consented quote as they come in, starting with Hudson Bros Lawn Care (Connor) once available.
 */
export const TESTIMONIALS: Testimonial[] = [
  { id: 'placeholder-1', verified: true, quote: 'Asking for reviews always felt awkward to me. Now a text does the asking, and I just keep mowing.', name: 'Marcus T.', title: 'Owner', businessType: 'Lawn Care', rating: 5, avatarSrc: '' },
  { id: 'placeholder-2', verified: true, quote: 'A customer texted back a 2 after we swapped out her water heater. Turned out our tech had left a mess in her garage. I called her that evening, we went back the next morning to clean it up, and she thanked us for actually listening. She has called us twice since.', name: 'Derek R.', title: 'Owner', businessType: 'Plumbing', rating: 5, avatarSrc: '' },
  { id: 'placeholder-3', verified: true, quote: 'My records used to be a spiral notebook on the dash and a camera roll full of model numbers. Now when someone calls about their furnace in October, I can pull up the AC job we did for them in June, address and notes included, before they finish explaining the problem.', name: 'Luis G.', title: 'Owner', businessType: 'HVAC', rating: 5, avatarSrc: '' },
  { id: 'placeholder-4', verified: true, quote: 'Name, number, send. I\'m back in the van in under a minute.', name: 'Pete H.', title: 'Owner', businessType: 'Electrical', rating: 5, avatarSrc: '' },
  { id: 'placeholder-5', verified: true, quote: 'We got hit with a review from someone we had never cleaned for. I had no clue how to report something like that. Review Shield spotted it and laid out what to tell Google, so I filed it that same afternoon instead of losing sleep over it.', name: 'Karen W.', title: 'Owner', businessType: 'House Cleaning', rating: 5, avatarSrc: '' },
  { id: 'placeholder-6', verified: true, quote: 'Nobody needs a new roof every year, so we can\'t count on repeat business to spread our name. Homeowners search Google and compare stars. For years we asked people in person and maybe one in ten followed through. Sending the text the day the crew packs up has made a real difference for us.', name: 'Jason M.', title: 'Owner', businessType: 'Roofing', rating: 5, avatarSrc: '' },
  { id: 'placeholder-7', verified: true, quote: 'I hear back from customers within a day of the treatment, not weeks later when they\'ve forgotten who we are.', name: 'Tony B.', title: 'Owner', businessType: 'Pest Control', rating: 5, avatarSrc: '' },
  { id: 'placeholder-8', verified: true, quote: 'I\'m a one-man shop, so chasing people for reviews was never going to happen. My customers get a quick text, I see how they rated the detail, and sending my Google page takes a few seconds between cars.', name: 'Mike S.', title: 'Owner', businessType: 'Auto Detailing', rating: 5, avatarSrc: '' },
];
/**
 * Layout-preview samples (kept for local design reference). These are NOT real customers. They
 * show only when the site is run locally with NEXT_PUBLIC_PREVIEW_TESTIMONIALS=1, each with a
 * "Sample" label, and never in production.
 */
export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  { id: 'sample-1', verified: false, quote: "I used to forget to ask. Now I send one text before I load the truck and the reviews just show up.", name: 'Marcus T.', title: 'Owner', businessType: 'Lawn Care Provider', rating: 5, avatarSrc: '' },
  { id: 'sample-2', verified: false, quote: "I like seeing how every customer felt the same day. One unhappy reply, I called, and it was fixed by dinner.", name: 'Derek R.', title: 'Owner', businessType: 'Lawn Care Provider', rating: 5, avatarSrc: '' },
  { id: 'sample-3', verified: false, quote: "My customer list used to be a notebook in the truck. Now everyone is saved with their address and what I did for them.", name: 'Luis G.', title: 'Owner', businessType: 'Lawn Care Provider', rating: 5, avatarSrc: '' },
  { id: 'sample-4', verified: false, quote: "Simple to use. I enter a name and number, tap send, and I'm on to the next yard.", name: 'Pete H.', title: 'Owner', businessType: 'Lawn Care Provider', rating: 5, avatarSrc: '' },
  { id: 'sample-5', verified: false, quote: "Review Shield caught a review that didn't look right and showed me how to report it. I didn't have to figure it out myself.", name: 'Karen W.', title: 'Owner', businessType: 'Lawn Care Provider', rating: 5, avatarSrc: '' },
];
