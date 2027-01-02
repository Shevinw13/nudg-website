import type { Metadata } from 'next';

const BASE_URL = 'https://www.nudgli.app';

export function createMetadata({
  title,
  description,
  path = '',
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${BASE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Nudgli',
      images: [
        {
          url: `${BASE_URL}/images/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Nudgli - Bad Google review? See if you can get it removed',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/images/og-image.png`],
    },
  };
}

export const homeMetadata = createMetadata({
  title: 'Bad Google Review? See If You Can Get It Removed | Nudgli',
  description: 'Nudgli finds Google reviews that may break Google\'s rules, walks you through reporting them, drafts a personal reply for every review and helps you get more. First check free, then $4.99/month.',
  path: '',
});

export const howToMetadata = createMetadata({
  title: 'How to Use Nudgli - Step-by-Step Video Guide',
  description: 'A step-by-step video showing every Nudgli feature: setup, sending review requests, the inbox, customers, QR code, Review Shield and tips for getting more Google reviews.',
  path: '/how-to',
});

export const privacyMetadata = createMetadata({
  title: 'Privacy Policy - Nudgli',
  description: 'Learn how Nudgli protects your data and respects your privacy. Read our privacy policy for details on data collection and usage.',
  path: '/privacy',
});

export const termsMetadata = createMetadata({
  title: 'Terms of Service - Nudgli',
  description: 'Read the Nudgli terms of service to understand the rules for using Nudgli Review Shield and SMS review requests.',
  path: '/terms',
});

export const smsPrivacyMetadata = createMetadata({
  title: 'SMS Messaging Privacy Policy - Nudgli',
  description: 'Privacy policy for SMS feedback-request messages sent by independent local businesses using the Nudgli platform.',
  path: '/sms-privacy',
});

export const smsTermsMetadata = createMetadata({
  title: 'SMS Messaging Terms & Conditions - Nudgli',
  description: 'Terms and conditions for SMS feedback-request messages sent by independent local businesses using the Nudgli platform.',
  path: '/sms-terms',
});
