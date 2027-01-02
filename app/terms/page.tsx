import type { Metadata } from 'next';
import { termsMetadata } from '@/lib/metadata';

export const metadata: Metadata = termsMetadata;

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy mb-8">Terms of Service</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy [&_h2]:mt-8 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-navy [&_h3]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2">
        <p className="text-sm text-gray-500">
          Effective Date: November 13, 2026 · Last updated: January 2, 2027
        </p>

        <p>
          These Terms of Service (&quot;Terms&quot;) govern your access to and use of the Nudgli mobile application
          and website located at nudgli.app (collectively, the &quot;Service&quot;), operated by Nudgli LLC (&quot;we,&quot;
          &quot;our,&quot; or &quot;us&quot;).
        </p>
        <p>
          By creating an account or using the Service, you agree to be bound by these Terms. If you do not
          agree, do not use the Service.
        </p>

        <h2>1. Eligibility</h2>
        <p>You must meet the following requirements to use the Service:</p>
        <ul>
          <li>You are at least 18 years of age.</li>
          <li>You have the legal authority to enter into these Terms on behalf of yourself or your business.</li>
          <li>You are located in the United States or a jurisdiction where the Service is available.</li>
          <li>You are not prohibited from using the Service under any applicable law.</li>
        </ul>

        <h2>2. Account Registration</h2>
        <ul>
          <li>You must provide accurate and complete information when creating your account.</li>
          <li>You are responsible for maintaining the security of your account credentials.</li>
          <li>You are responsible for all activity that occurs under your account.</li>
          <li>You must notify us immediately at <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a> if you suspect unauthorized access to your account.</li>
        </ul>

        <h2>3. Description of Service</h2>
        <p>
          Nudgli helps local service businesses protect and grow their Google reviews. Depending on your
          version of the app and your plan, the Service includes one or both of the following:
        </p>
        <h3>Review Shield</h3>
        <ul>
          <li>Watches the Google Business Profile listing you choose and alerts you to new reviews.</li>
          <li>Uses AI to flag reviews that may break Google&apos;s content policies, and explains why.</li>
          <li>Guides you through reporting a review to Google and, if Google keeps it, through appealing.</li>
          <li>Drafts replies to reviews that you can edit, then copy to Google or, if you connect your Google account, post to Google from the app.</li>
          <li>Keeps a history of the reviews you acted on and their outcomes.</li>
        </ul>
        <h3>SMS review requests</h3>
        <p>Available on the Starter, Growth, and Pro plans. SMS review requests allow you to:</p>
        <ul>
          <li>Send SMS review requests to your customers from a dedicated phone number assigned to your business.</li>
          <li>Collect customer satisfaction ratings and feedback through SMS.</li>
          <li>Send your Google Business Profile link to customers at your discretion from within the app.</li>
          <li>Receive private feedback from customers who want to share details about their experience.</li>
          <li>Receive customer replies, photos (MMS), and forwarded inbound calls through your dedicated number.</li>
          <li>Maintain an ongoing record of your customers, including per-customer status, history, and private notes.</li>
          <li>Import existing customers into your customer list from your phone&apos;s contacts or a spreadsheet file. Importing does not send any message.</li>
          <li>Track review activity, response rates, and business growth through a dashboard.</li>
        </ul>
        <p>
          To use SMS review requests, Nudgli provisions a dedicated phone number for your business and registers
          it for SMS messaging compliance. Messaging capabilities are activated once your registration is
          approved, which typically takes a few minutes to a few hours. You may continue using all other
          features of the app while registration is pending.
        </p>

        <h2>4. Subscriptions and Payment</h2>
        <h3>Review Shield subscription</h3>
        <ul>
          <li>Review Shield is available as its own monthly subscription. The current price is shown in the app before you buy.</li>
          <li>Review Shield may include a free trial (currently 7 days), offered through the Apple App Store. Starting the trial requires confirming the subscription with your Apple ID. Unless you cancel at least 24 hours before the trial ends, your Apple ID is charged the subscription price when the trial ends and the subscription renews automatically.</li>
          <li>Apple allows one free trial per Apple ID. If you are not eligible for a trial, you are charged when you confirm the purchase.</li>
          <li>We send a reminder shortly before your trial ends if you have notifications turned on. You can cancel anytime in your iPhone Settings under Apple ID, Subscriptions.</li>
          <li>Review Shield is available monthly or yearly. Prices are shown in the app before you confirm.</li>
          <li>In earlier versions of the app, Review Shield is also included with the Growth and Pro plans described below.</li>
        </ul>
        <h3>SMS review request plans</h3>
        <ul>
          <li>The SMS review request plans are Starter, Growth, and Pro. Each plan includes a monthly SMS quota. Messages beyond your quota will not be sent until the next billing cycle or an upgrade.</li>
          <li>Paid SMS plans include a 7-day free trial. You will not be charged during the trial period. SMS messaging is not available during the free trial; it activates upon the first payment.</li>
          <li>If you cancel an SMS plan, your account reverts to free account access at the end of the current billing period.</li>
        </ul>
        <h3>All subscriptions</h3>
        <ul>
          <li>Subscriptions auto-renew monthly unless cancelled at least 24 hours before the end of the current billing period.</li>
          <li>Payment is charged to your Apple ID account at confirmation of purchase.</li>
          <li>Prices are subject to change. We will provide notice of price changes in advance.</li>
          <li>You may cancel your subscription at any time through your Apple ID account settings. Cancellation takes effect at the end of the current billing period.</li>
          <li>Refunds are handled by Apple in accordance with their refund policies.</li>
          <li>No credit card information is collected or stored by Nudgli.</li>
        </ul>

        <h2>5. Acceptable Use</h2>
        <p>You agree to use the Service only for lawful purposes. Specifically, you agree that you will:</p>
        <ul>
          <li>Only connect or monitor a Google Business Profile listing for a business you own or are authorized to manage.</li>
          <li>Only report reviews to Google that you genuinely believe break Google&apos;s policies, and not use reporting to remove honest negative reviews.</li>
          <li>Not post replies that are false, misleading, threatening, or that disclose a customer&apos;s private information.</li>
          <li>Comply with the Federal Trade Commission&apos;s rule on consumer reviews and testimonials (16 CFR Part 465) and similar laws.</li>
          <li>If you use SMS review requests, obtain proper consent from each customer before sending them an SMS through the Service.</li>
          <li>Comply with the Telephone Consumer Protection Act (TCPA) and all applicable federal, state, and local laws regarding SMS and telemarketing communications.</li>
          <li>Only send review requests to customers with whom you have an existing business relationship.</li>
          <li>Not use the Service to send unsolicited messages, spam, or messages to purchased contact lists.</li>
          <li>Not use the Service to harass, threaten, or send abusive content to any person.</li>
          <li>Not use the Service to solicit fake reviews or manipulate review platforms.</li>
          <li>Not attempt to circumvent SMS quotas, duplicate protections, or opt-out mechanisms.</li>
          <li>Not reverse engineer, decompile, or attempt to extract the source code of the Service.</li>
          <li>Not use the Service in any way that could damage, disable, or impair its operation.</li>
        </ul>

        <h2>6. SMS Compliance and TCPA (SMS review requests only)</h2>
        <p>
          Nudgli sends SMS messages to your customers on your behalf. You acknowledge and agree that:
        </p>
        <ul>
          <li>You are the sender of record for all SMS messages sent through your account.</li>
          <li>You bear sole responsibility for obtaining prior express consent from recipients before using the Service to contact them.</li>
          <li>Nudgli automatically honors opt-out requests. When a recipient replies &quot;STOP,&quot; no further messages will be sent to that number from your account.</li>
          <li>You will not send messages to numbers on the National Do Not Call Registry unless you have an existing business relationship or prior express consent.</li>
          <li>You will maintain records of consent as required by law.</li>
          <li>Violation of TCPA or other messaging laws may result in immediate suspension or termination of your account.</li>
          <li>Mobile information and messaging consent collected by Nudgli will not be shared with third parties or affiliates for marketing or promotional purposes. Message and data rates may apply.</li>
        </ul>

        <h2>7. SMS Messaging and Business Responsibilities (SMS review requests only)</h2>
        <p>By registering a business for SMS review requests, you agree to the following:</p>
        <ul>
          <li><strong>Verification:</strong> You consent to receive a one-time verification text from our messaging provider (Twilio) at the mobile number you provide. You must reply to this message to activate messaging. The mobile number must be a number you own and control.</li>
          <li><strong>Customer consent (including follow-ups):</strong> You are solely responsible for obtaining consent from your own customers before sending them any message through Nudgli. You represent that you have a prior relationship with each customer you contact and that you have obtained their permission to be contacted by SMS. This responsibility applies to every message you send, including follow-up review requests, re-engagement messages, and reminders sent on a recurring cadence. Nudgli&apos;s follow-up and re-engagement features are tools to help you contact customers who have already consented; enabling them does not create or substitute for that consent.</li>
          <li><strong>Compliance:</strong> You agree to use Nudgli&apos;s messaging features in compliance with all applicable laws, including the Telephone Consumer Protection Act (TCPA) and carrier requirements. You will not use the service to send spam, marketing to non-consenting recipients, or prohibited content.</li>
          <li><strong>Message rates:</strong> Standard message and data rates may apply. Message frequency varies based on your usage.</li>
          <li><strong>Opt-out handling:</strong> Recipients may reply STOP to opt out. Nudgli honors opt-out requests automatically, and you agree not to circumvent them.</li>
        </ul>

        <h2>8. Customer Data (SMS review requests only)</h2>
        <ul>
          <li>You retain ownership of the customer data (phone numbers, names) that you input into the Service.</li>
          <li>You grant us a limited license to use this data solely to operate the Service on your behalf (sending messages, displaying responses, generating analytics).</li>
          <li>You represent that you have the right to provide this customer data to us and that doing so does not violate any law or third-party rights.</li>
          <li><strong>Imported customers:</strong> You may only import people who are your own customers. Importing a customer, from Contacts or a file, is not consent to contact them. You must have each customer&apos;s consent before sending them any message through Nudgli, as described in Sections 6 and 7.</li>
          <li>We will not use your customer data for our own marketing purposes or share it with other Nudgli users.</li>
          <li>Upon account deletion, customer data will be removed within 30 days.</li>
          <li><strong>Customer notes:</strong> Customer notes are for legitimate business record-keeping only. You agree not to store unlawful, discriminatory, or sensitive personal information (such as health, financial, or protected-category data) about your customers, and you are solely responsible for the content and lawful use of any notes you create.</li>
          <li><strong>Customer-submitted media:</strong> Customers may send photos (MMS) that are stored with their feedback record. You are responsible for not soliciting sensitive, unlawful, or protected-category images, and for the lawful use and retention of any media you receive.</li>
          <li><strong>Lawful basis:</strong> You represent that you have a lawful basis to store and process information about your customers, and you remain the controller of that data. Nudgli processes it on your behalf solely to provide the Service.</li>
        </ul>
        <p>
          <strong>Data Processing.</strong> To the extent that Nudgli processes personal information on your behalf,
          Nudgli acts as a &quot;service provider&quot; (as defined under the CCPA) or &quot;processor&quot; (as defined
          under applicable data protection laws). We will process customer data only as necessary to provide the
          Service and in accordance with your instructions as expressed through your use of the Service. We will not
          sell, retain, use, or disclose customer data for any purpose other than performing the Service. We implement
          commercially reasonable security measures as described in our{' '}
          <a href="/privacy" className="text-teal hover:underline">Privacy Policy</a>. Upon termination of your
          account, customer data will be deleted in accordance with our data retention policy. You may request a copy
          of your customer data at any time by contacting{' '}
          <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a>.
        </p>

        <h2>9. Intellectual Property</h2>
        <ul>
          <li>The Service, including its design, code, features, and branding, is owned by Nudgli and protected by copyright, trademark, and other intellectual property laws.</li>
          <li>You are granted a limited, non-exclusive, non-transferable, revocable license to use the Service for its intended purpose during your active subscription.</li>
          <li>You may not copy, modify, distribute, or create derivative works based on the Service.</li>
          <li>The Nudgli name, logo, and related marks are our trademarks. You may not use them without our prior written consent.</li>
        </ul>

        <h2>10. Third-Party Services</h2>
        <p>The Service integrates with or relies on the following third-party services:</p>
        <ul>
          <li><strong>Apple App Store:</strong> For subscription billing and app distribution. Subject to Apple&apos;s Terms of Service.</li>
          <li><strong>Google:</strong> Review Shield reads publicly available review data about your listing through the Google Places API. If you choose to connect your Google account, Review Shield also uses the Google Business Profile APIs to read your reviews and post the replies you approve. Google features are subject to the <a href="https://maps.google.com/help/terms_maps/" className="text-teal hover:underline">Google Maps Terms of Service</a> and the <a href="https://policies.google.com/privacy" className="text-teal hover:underline">Google Privacy Policy</a>. See our <a href="/privacy" className="text-teal hover:underline">Privacy Policy</a> for how we handle Google user data.</li>
          <li><strong>Twilio (SMS review requests only):</strong> For phone number provisioning, SMS registration, and message delivery. Your business information is shared with Twilio for compliance registration. We use commercially reasonable efforts to ensure delivery but cannot guarantee it.</li>
          <li><strong>Anthropic (Claude AI):</strong> For analyzing Google reviews for potential policy violations and drafting reply suggestions. Review content and your business name are shared with Anthropic for this purpose.</li>
          <li><strong>RevenueCat:</strong> For confirming your App Store subscription status.</li>
        </ul>

        <h2>11. Review Shield</h2>
        <p>By using Review Shield, you acknowledge and agree that:</p>
        <ul>
          <li><strong>Google decides.</strong> Only Google can remove a review. Nudgli does not remove reviews, does not report reviews on your behalf, and does not guarantee that any review will be removed. Reports and appeals are submitted by you through Google&apos;s own tools.</li>
          <li><strong>AI is guidance.</strong> AI flags and explanations can be wrong. They are not legal advice. You decide whether to report a review, reply, or leave it as is.</li>
          <li><strong>You approve every reply.</strong> Drafted replies are suggestions. You are responsible for reviewing and editing any reply before it is posted. Nudgli never posts a reply without your action.</li>
          <li><strong>Coverage depends on Google.</strong> Without a connected Google account, Google&apos;s public data shows only a limited number of recent reviews, so Review Shield may not see every review. Check timing depends on Google&apos;s services and is not guaranteed.</li>
          <li><strong>Connecting Google is optional.</strong> If you connect, you authorize Nudgli to read your Business Profile reviews and to post the replies you approve. You can disconnect at any time in Settings.</li>
          <li><strong>Retention.</strong> Review content is deleted no later than 30 days after we last retrieved it, as described in our Privacy Policy.</li>
        </ul>
        <p>
          We are not responsible for the availability, accuracy, or practices of third-party services.
          Your use of third-party services is governed by their respective terms and policies.
        </p>

        <h2>12. Service Availability</h2>
        <ul>
          <li>We strive to maintain high availability but do not guarantee uninterrupted access to the Service.</li>
          <li>We may perform maintenance, updates, or modifications that temporarily affect availability.</li>
          <li>SMS delivery depends on carrier networks and is not guaranteed for every message.</li>
          <li>Review Shield depends on Google&apos;s services, which may change, limit, or stop the data available to us.</li>
          <li>We reserve the right to modify, suspend, or discontinue any feature of the Service at any time with reasonable notice.</li>
        </ul>

        <h2>13. Termination</h2>
        <ul>
          <li>You may stop using the Service and cancel your subscription at any time.</li>
          <li>We may suspend or terminate your account immediately if you violate these Terms, engage in fraudulent activity, or use the Service in a way that harms others or our systems.</li>
          <li>Upon termination, your right to use the Service ceases immediately. Data deletion will follow the timeline described in our Privacy Policy.</li>
          <li>Sections of these Terms that by their nature should survive termination will survive (including Limitation of Liability, Indemnification, and Dispute Resolution).</li>
        </ul>

        <h2>14. Disclaimer of Warranties</h2>
        <p>
          THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND,
          EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
        </p>
        <p>We do not warrant that:</p>
        <ul>
          <li>The Service will be uninterrupted, error-free, or secure.</li>
          <li>All SMS messages will be delivered successfully.</li>
          <li>The Service will result in increased reviews or business growth.</li>
          <li>Any review will be flagged correctly, or removed by Google.</li>
          <li>Customer responses or reviews will be accurate or favorable.</li>
        </ul>

        <h2>15. Limitation of Liability</h2>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, NUDGLI AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND
          AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
          DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, BUSINESS OPPORTUNITIES, OR
          REPUTATION, ARISING FROM OR RELATED TO YOUR USE OF THE SERVICE.
        </p>
        <p>
          OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS RELATED TO THE SERVICE SHALL NOT EXCEED THE
          AMOUNT YOU PAID US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
        </p>

        <h2>16. Indemnification</h2>
        <p>
          You agree to indemnify, defend, and hold harmless Nudgli and its officers, directors, employees,
          and agents from any claims, damages, losses, liabilities, costs, or expenses (including reasonable
          attorneys&apos; fees) arising from:
        </p>
        <ul>
          <li>Your use of the Service.</li>
          <li>Your violation of these Terms.</li>
          <li>Your violation of any law or regulation, including TCPA.</li>
          <li>SMS messages sent through your account.</li>
          <li>Reviews you report and replies you post through the Service.</li>
          <li>Any dispute between you and your customers.</li>
        </ul>

        <h2>17. Dispute Resolution</h2>
        <p>
          Any dispute arising from these Terms or the Service shall be resolved through binding
          arbitration administered by the American Arbitration Association (AAA) under its Consumer
          Arbitration Rules. Arbitration will take place in the state where Nudgli is incorporated,
          unless otherwise agreed.
        </p>
        <p>
          You agree to resolve disputes on an individual basis and waive any right to participate in
          a class action or class-wide arbitration.
        </p>
        <p>
          Notwithstanding the above, either party may seek injunctive or equitable relief in a court
          of competent jurisdiction for matters involving intellectual property or unauthorized access
          to the Service.
        </p>

        <h2>18. Governing Law</h2>
        <p>
          These Terms are governed by and construed in accordance with the laws of the State of Georgia,
          without regard to its conflict of law provisions.
        </p>

        <h2>19. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. We will notify you of material changes by posting
          the updated Terms on this page and updating the Effective Date. For significant changes, we may
          also notify you via email or in-app notification. Your continued use of the Service after changes
          take effect constitutes acceptance of the updated Terms.
        </p>

        <h2>20. General Provisions</h2>
        <ul>
          <li><strong>Entire Agreement:</strong> These Terms, together with our Privacy Policy, constitute the entire agreement between you and Nudgli regarding the Service.</li>
          <li><strong>Severability:</strong> If any provision of these Terms is found to be unenforceable, the remaining provisions remain in full effect.</li>
          <li><strong>Waiver:</strong> Our failure to enforce any right or provision of these Terms does not constitute a waiver of that right or provision.</li>
          <li><strong>Assignment:</strong> You may not assign or transfer these Terms without our prior written consent. We may assign these Terms without restriction.</li>
          <li><strong>Force Majeure:</strong> We are not liable for delays or failures caused by events beyond our reasonable control, including natural disasters, carrier outages, or government actions.</li>
        </ul>

        <h2>21. Contact Us</h2>
        <p>If you have questions about these Terms, contact us at:</p>
        <p>
          Nudgli LLC<br />
          Email:{' '}
          <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a>
        </p>
      </div>
    </div>
  );
}
