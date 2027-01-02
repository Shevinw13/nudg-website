import { redirect } from 'next/navigation';

// The step-by-step video covered the 1.x texting app. Nudgli 2.0's walkthrough
// lives on the homepage. The video files stay in /public because older app
// versions still play them.
export default function HowToPage() {
  redirect('/#how-it-works');
}
