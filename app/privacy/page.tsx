import type { Metadata } from 'next';
import { privacyMetadata } from '@/lib/metadata';

export const metadata: Metadata = privacyMetadata;

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy mb-8">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-700 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy [&_h2]:mt-8 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-navy [&_h3]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
        <p className="text-sm text-gray-500">
          Effective Date: July 4, 2026 · Last updated: January 1, 2027
        </p>

        <p>
          Nudgli LLC (&quot;Nudgli,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the Nudgli mobile application
          and the website located at nudgli.app (collectively, the &quot;Service&quot;). This Privacy Policy
          describes how we collect, use, disclose, and protect personal information when you use the Service.
        </p>

        <p>The Service has two parts. Depending on your version of the app and your plan, you may use one or both:</p>
        <ul>
          <li><strong>Review Shield:</strong> watches your business&apos;s Google reviews, flags reviews that may break Google&apos;s content policies, guides you through reporting them to Google, and helps you draft and post replies.</li>
          <li><strong>SMS review requests:</strong> lets you text your own customers to ask about their experience and share your Google review link. Sections of this policy about customers, text messages, and Twilio apply only if your account uses SMS review requests.</li>
        </ul>

        <p>
          By using the Service, you agree to the collection and use of information as described in this policy.
          If you do not agree, please do not use the Service.
        </p>

        <h2>1. Information We Collect</h2>

        <h3>Information You Provide</h3>
        <ul>
          <li><strong>Account information:</strong> Name, email address, business name, and the Google Business Profile listing you choose for your business. Accounts that use SMS review requests also provide a phone number.</li>
          <li><strong>Business details (SMS review requests only):</strong> Business phone number (mobile), street address, city, state, zip code, and website (optional), collected during onboarding for SMS registration.</li>
          <li><strong>Customer data (SMS review requests only):</strong> Phone numbers and optional names of your customers that you enter to send review requests.</li>
          <li><strong>Imported customer lists (SMS review requests only):</strong> Business owners may add existing customers to their customer list in bulk, either by selecting people from their phone&apos;s contacts or by choosing a spreadsheet file (such as Excel or CSV). From Contacts, only the contacts the owner selects are uploaded, and only each contact&apos;s name and one phone number; the rest of the address book never leaves the device. From a spreadsheet, the file is read on the device and is not uploaded or stored; only the name, phone number, address, and last service date columns are sent to us. Imported names, phone numbers, and addresses are encrypted at rest and are visible only to the business that imported them. Importing does not send any text message. Nudgli only messages an imported customer when the business owner chooses to send that customer a review request.</li>
          <li><strong>Customer-submitted media (SMS review requests only):</strong> Customers may send photos or other media (MMS) to the business&apos;s dedicated number. This media is received through our SMS provider (Twilio), stored, and displayed to the business alongside that customer&apos;s feedback. Businesses are responsible for not soliciting or storing sensitive images, and this media is treated the same as other customer content described in this policy.</li>
          <li><strong>Customer notes (SMS review requests only):</strong> Business owners may store private notes about their own customers (e.g., service preferences or access instructions). These notes are encrypted at rest, visible only to the business that created them, and are never sold or shared with third parties. Nudgli does not use note content for any purpose other than displaying it back to the business that wrote it.</li>
          <li><strong>Customer records (SMS review requests only):</strong> For each customer a business contacts through Nudgli, we retain a record of interactions (request dates, ratings, feedback) so the business can see their relationship history.</li>
          <li><strong>Review actions:</strong> What you do with a review in Review Shield, such as marking it reported, recording Google&apos;s decision, leaving it as is, or replying, and the reply text you write or approve.</li>
          <li><strong>Payment information:</strong> Subscription purchases are processed by Apple through the App Store. We do not collect or store credit card numbers or billing details.</li>
          <li><strong>Communications:</strong> Messages you send to our support team.</li>
        </ul>

        <h3>Information Collected Automatically</h3>
        <ul>
          <li><strong>Device information:</strong> Device type, operating system version, and a push notification token if you turn on notifications.</li>
          <li><strong>Usage data:</strong> Features used and in-app actions, such as reviews opened and review requests sent.</li>
          <li><strong>Crash and error reports:</strong> Technical details about app errors, used to fix bugs.</li>
          <li><strong>Log data:</strong> IP address, access times, pages viewed on our website, and referring URLs.</li>
          <li><strong>Device permissions:</strong> If you choose to import customers from Contacts, the app asks for access to your contacts. This permission is optional, you can choose which contacts to share (on iOS 18 and later), and you can turn it off at any time in your device settings. Contact information is used only to let you pick customers and is never used for advertising or sold.</li>
          <li><strong>Cookies and similar technologies:</strong> We use cookies on our website for analytics and functionality. You can manage cookie preferences through your browser settings.</li>
        </ul>

        <h3>Information from Third Parties</h3>
        <ul>
          <li><strong>Public Google review data:</strong> Through the Google Places API, we retrieve publicly available information about the Google listing you choose: business name, address, star rating, total review count, and recent reviews (reviewer display name, profile photo link, star rating, review text, and review date).</li>
          <li><strong>Google Business Profile data (only if you connect Google):</strong> See Section 2.</li>
          <li><strong>App Store data:</strong> Subscription status from Apple, delivered to us through RevenueCat.</li>
          <li><strong>SMS delivery data (SMS review requests only):</strong> Delivery status and response data from our SMS service provider (Twilio) for messages sent through the Service.</li>
          <li><strong>Inbound messages and media (SMS review requests only):</strong> When a customer replies to a message or sends a photo (MMS), we receive that content through Twilio and deliver it to the business owner.</li>
          <li><strong>Inbound call routing (SMS review requests only):</strong> When a customer calls a business&apos;s dedicated number, we route the call to the business owner&apos;s own phone through Twilio. Nudgli does not answer or record the contents of these calls.</li>
          <li><strong>SMS registration data (SMS review requests only):</strong> Registration status and phone number assignment from Twilio when provisioning your dedicated business phone number.</li>
        </ul>

        <h2>2. Google User Data</h2>
        <p>
          Connecting your Google account is optional. Review Shield works without it by reading your public
          Google listing. If you choose to sign in with Google, you get full review history and can post replies
          to Google from the app. This section explains exactly what we access and how we handle it.
        </p>

        <h3>What we access</h3>
        <ul>
          <li><strong>Basic Google account information</strong> (scopes <code>openid</code>, <code>email</code>, <code>profile</code>): Google Sign-In shares your name, email address, and profile picture with the app to complete sign-in. We do not store them.</li>
          <li><strong>Google Business Profile</strong> (scope <code>business.manage</code>): the Business Profile accounts and locations you manage, so you can choose your listing, and that listing&apos;s reviews, including reviewer display names, profile photo links, star ratings, review text, review dates, and existing owner replies.</li>
        </ul>

        <h3>How we use it</h3>
        <ul>
          <li>To show your reviews in the app and notify you about new ones.</li>
          <li>To check reviews for possible violations of Google&apos;s content policies and to draft suggested replies.</li>
          <li>To post a reply to a review on Google, only when you tap the button to post it. Nudgli never posts, edits, or deletes anything on your Business Profile without your action.</li>
          <li>To show when Google has removed a review you reported, or when a reply has been posted.</li>
        </ul>
        <p>We do not use Google user data for advertising, we do not sell it, and we do not use it to train AI models.</p>

        <h3>Sharing</h3>
        <ul>
          <li><strong>Anthropic:</strong> review text, star rating, reviewer display name, and your business name are sent to Anthropic, our AI provider, to analyze reviews and draft replies. Anthropic processes this data on our behalf under commercial terms that do not allow it to train its models on our data.</li>
          <li><strong>Hosting:</strong> data is stored with our cloud hosting provider (Supabase) in the United States.</li>
          <li>We do not share Google user data with anyone else, except when required by law.</li>
        </ul>

        <h3>Storage, security, and retention</h3>
        <ul>
          <li>Google gives us a long-lived access credential (a refresh token). We encrypt it with AES-256 and keep it only on our servers. It is never stored on your device.</li>
          <li>Review content is kept as described in Section 6: no longer than 30 days after we last retrieved it from Google.</li>
        </ul>

        <h3>Your control</h3>
        <ul>
          <li>You can disconnect Google at any time in the app under Settings → Google Business Listing. Disconnecting revokes our access with Google and deletes the stored credential.</li>
          <li>You can also remove Nudgli&apos;s access at <a href="https://myaccount.google.com/permissions" className="text-teal hover:underline">myaccount.google.com/permissions</a>.</li>
          <li>Deleting your Nudgli account deletes all Google data we hold for you.</li>
        </ul>

        <h3>Limited Use</h3>
        <p>
          Nudgli&apos;s use and transfer of information received from Google APIs to any other app will adhere to the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-teal hover:underline">Google API Services User Data Policy</a>,
          including the Limited Use requirements.
        </p>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>To provide, operate, and maintain the Service.</li>
          <li>To watch your Google listing for new reviews, flag reviews that may break Google&apos;s policies, and notify you.</li>
          <li>To draft review replies for you to edit and approve.</li>
          <li>To show your review activity and history in the app.</li>
          <li>To send SMS review requests to your customers on your behalf (SMS review requests only).</li>
          <li>To store and display your customer list, including customers you import, so you can decide when to ask each one for a review (SMS review requests only).</li>
          <li>To send you push notifications about new reviews, feedback, and account activity.</li>
          <li>To process your subscription through the App Store.</li>
          <li>To respond to your support requests.</li>
          <li>To detect, prevent, and address fraud, abuse, or technical issues.</li>
          <li>To comply with legal obligations.</li>
        </ul>

        <h2>4. How We Share Your Information</h2>
        <p>We do not sell your personal information or your customers&apos; personal information. We share data only in the following circumstances:</p>
        <ul>
          <li><strong>AI provider (Anthropic):</strong> For Review Shield, we send review text, star rating, reviewer display name, and your business name to Anthropic&apos;s Claude AI for policy analysis and reply drafting. We do not send your email address, your phone number, or your customers&apos; phone numbers to Anthropic.</li>
          <li><strong>Google:</strong> We send your Google listing&apos;s identifier to Google to retrieve public review data. If you connect Google, we send the replies you choose to post. Use of Google Maps data in the Service is also subject to the{' '}
            <a href="https://policies.google.com/privacy" className="text-teal hover:underline">Google Privacy Policy</a>.</li>
          <li><strong>SMS provider (Twilio, SMS review requests only):</strong> We share customer phone numbers with Twilio solely to deliver SMS messages on your behalf. We also share your business information (name, address, and phone) with Twilio to register your dedicated business phone number for SMS messaging compliance.</li>
          <li><strong>Subscription management (Apple and RevenueCat):</strong> Apple processes payments. RevenueCat receives your account ID and purchase records to confirm your subscription status.</li>
          <li><strong>Push notifications (Expo and Apple):</strong> Notification content, such as a reviewer&apos;s name and star rating, passes through Expo&apos;s push service and Apple Push Notification service to reach your device.</li>
          <li><strong>Cloud infrastructure (Supabase):</strong> Your data is stored on secure cloud servers in the United States.</li>
          <li><strong>Analytics and crash reporting (PostHog and Sentry):</strong> These providers receive usage events and error reports linked to an internal account ID so we can improve the app and fix bugs.</li>
          <li><strong>Legal requirements:</strong> We may disclose information if required by law, court order, or governmental regulation, or if we believe disclosure is necessary to protect our rights, your safety, or the safety of others.</li>
          <li><strong>Business transfers:</strong> If Nudgli is involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you before your information becomes subject to a different privacy policy.</li>
        </ul>

        <h2>5. Data Security</h2>
        <p>
          We implement commercially reasonable security measures to protect your information, including:
        </p>
        <ul>
          <li>AES-256 encryption at rest for sensitive data, including customer contact details and Google access credentials.</li>
          <li>TLS encryption for data in transit.</li>
          <li>Database access rules so each business can see only its own data.</li>
          <li>Access controls and authentication for all internal systems.</li>
          <li>Audit logging of sensitive operations.</li>
        </ul>
        <p>
          No method of transmission or storage is 100% secure. While we strive to protect your information,
          we cannot guarantee absolute security.
        </p>

        <h2>6. Data Retention</h2>
        <ul>
          <li><strong>Account data:</strong> Retained for as long as your account is active. Upon account deletion, we remove your personal information within 30 days.</li>
          <li><strong>Google review content:</strong> Review text, reviewer names, and profile photo links are deleted no later than 30 days after we last retrieved them from Google. For reviews you acted on (for example, reported to Google), we keep only the star rating, date, and the status you recorded, so your history stays accurate. The review&apos;s text and the reviewer&apos;s name are still deleted.</li>
          <li><strong>Google access credential:</strong> Kept until you disconnect Google or delete your account, then deleted.</li>
          <li><strong>Customer phone numbers (SMS review requests only):</strong> Kept as part of your customer records (below) so you can see each customer&apos;s history. Active SMS conversation data expires after 72 hours of inactivity.</li>
          <li><strong>Imported customers (SMS review requests only):</strong> Retained for as long as your account is active, or until you remove them. You can remove an imported customer at any time within the app, and all imported customers are deleted when you delete your account.</li>
          <li><strong>Customer records and notes (SMS review requests only):</strong> Retained for as long as your account is active so you can view your relationship history with each customer. You can delete a customer&apos;s record and notes at any time within the app.</li>
          <li><strong>Customer-submitted media (SMS review requests only):</strong> Photos and other media sent by customers are retained as part of that customer&apos;s feedback record for as long as your account is active, and are deleted when you delete the associated customer record or your account.</li>
          <li><strong>SMS logs (SMS review requests only):</strong> Retained for up to 12 months for analytics and dispute resolution, then automatically deleted.</li>
          <li><strong>Aggregated analytics:</strong> May be retained indefinitely in de-identified form.</li>
        </ul>

        <h2>7. Your Rights and Choices</h2>

        <h3>All Users</h3>
        <ul>
          <li><strong>Access:</strong> You can request a copy of the personal information we hold about you.</li>
          <li><strong>Correction:</strong> You can update your account information at any time within the app.</li>
          <li><strong>Deletion:</strong> You can delete your account and all associated data directly within the app (Settings → Account &amp; Security → Delete Account). Deletion is processed immediately. You may also contact us at <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a> and we will process your request within 30 days.</li>
          <li><strong>Google access:</strong> You can disconnect Google at any time, as described in Section 2.</li>
          <li><strong>Push notifications:</strong> You can opt out of push notifications through your device settings.</li>
        </ul>

        <h3>California Residents (CCPA/CPRA)</h3>
        <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act and the California Privacy Rights Act:</p>
        <ul>
          <li>The right to know what personal information we collect, use, and disclose.</li>
          <li>The right to delete your personal information.</li>
          <li>The right to opt out of the sale or sharing of personal information. We do not sell or share personal information as defined by the CCPA/CPRA.</li>
          <li>The right to non-discrimination for exercising your privacy rights.</li>
          <li>The right to correct inaccurate personal information.</li>
          <li>The right to limit the use of sensitive personal information. We do not use sensitive personal information for purposes beyond what is necessary to provide the Service.</li>
        </ul>
        <p>
          To exercise these rights, contact us at{' '}
          <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a>.
          We will verify your identity before processing any request.
        </p>

        <h2>8. SMS and TCPA Compliance (SMS review requests only)</h2>
        <p>
          Nudgli sends SMS messages to your customers on your behalf. As the user of our Service, you are
          responsible for obtaining appropriate consent from your customers before sending review requests.
          By using SMS review requests, you represent and warrant that:
        </p>
        <ul>
          <li>You have obtained prior express consent from each customer before sending them an SMS through Nudgli. Importing a customer into Nudgli is not consent to receive texts; you must have that consent before sending each customer a review request.</li>
          <li>You have the right to upload any customer information you import (from Contacts or a file), and you only import people who are your customers.</li>
          <li>You comply with the Telephone Consumer Protection Act (TCPA) and all applicable federal, state, and local laws regarding SMS communications.</li>
          <li>You will honor opt-out requests. Nudgli automatically processes &quot;STOP&quot; replies and will not send further messages to numbers that have opted out.</li>
        </ul>
        <p>
          We do not share, sell, or provide your mobile phone number or messaging consent data to third parties
          or affiliates for marketing or promotional purposes. Message frequency varies: customers typically
          receive 1-3 messages per service interaction. Message and data rates may apply. Reply STOP to opt
          out at any time. Reply HELP for assistance.
        </p>

        <h2>9. SMS/Text Messaging (SMS review requests only)</h2>
        <p>
          Nudgli sends SMS messages on behalf of businesses that use our platform to request feedback
          from their customers. The dedicated number assigned to a business can also receive replies,
          photos (MMS), and calls from customers. Replies and media are delivered to the business owner,
          and inbound calls are forwarded to the business owner&apos;s own phone. The number is not
          monitored 24/7, and an automated courtesy reply informs customers of this when they message
          outside an active feedback conversation.
        </p>
        <ul>
          <li><strong>Consent:</strong> Business owners confirm they have obtained consent from their customers before sending review requests through Nudgli. Business owners also consent to receive a one-time verification text from our messaging provider (Twilio) during registration.</li>
          <li><strong>Mobile information:</strong> We do not sell or share mobile phone numbers or SMS consent with third parties for marketing or promotional purposes. Phone numbers are used solely to deliver review-request messages and to operate the service.</li>
          <li><strong>Message frequency:</strong> Message frequency varies based on how often a business sends review requests.</li>
          <li><strong>Message and data rates:</strong> Message and data rates may apply.</li>
          <li><strong>Opt-out:</strong> Recipients can reply STOP at any time to stop receiving messages, or HELP for assistance.</li>
        </ul>

        <h2>10. Children&apos;s Privacy</h2>
        <p>
          The Service is not intended for use by anyone under the age of 18. We do not knowingly collect
          personal information from children. If we learn that we have collected personal information from
          a child under 18, we will delete that information promptly. If you believe a child has provided
          us with personal information, please contact us.
        </p>

        <h2>11. International Data Transfers</h2>
        <p>
          Your information is processed and stored in the United States. If you access the Service from
          outside the United States, your information will be transferred to and processed in the United States,
          where data protection laws may differ from those in your jurisdiction.
        </p>

        <h2>12. Third-Party Links</h2>
        <p>
          The Service may contain links to third-party websites or services (such as Google Reviews).
          We are not responsible for the privacy practices of these third parties. We encourage you to
          review their privacy policies before providing them with your information.
        </p>

        <h2>13. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of material changes by
          posting the updated policy on this page and updating the &quot;Last updated&quot; date above. For significant
          changes, we may also notify you via email or in-app notification. Your continued use of the Service
          after changes constitutes acceptance of the updated policy.
        </p>

        <h2>14. Contact Us</h2>
        <p>If you have questions or concerns about this Privacy Policy or our data practices, contact us at:</p>
        <p>
          Nudgli LLC<br />
          Email:{' '}
          <a href="mailto:support@nudgli.app" className="text-teal hover:underline">support@nudgli.app</a>
        </p>
      </div>
    </div>
  );
}
