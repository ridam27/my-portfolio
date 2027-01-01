import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How project inquiries and personal details submitted on ridamsatkar.dev are handled.',
};

const SECTIONS = [
  {
    heading: 'Information you share',
    paragraphs: [
      'You can browse every page of this portfolio without creating an account or giving away personal data. The only time information is collected is when you choose to submit the project inquiry form on the Contact page.',
    ],
    list: [
      'Your name and email address so I can reply directly.',
      'Optional details you include, such as country, current website URL, selected services, budget range, timeline, and project notes.',
    ],
  },
  {
    heading: 'How your information is used',
    paragraphs: [
      'Details submitted through the contact form are used strictly to read your brief, evaluate scope, and respond to you about your project or role inquiry. Your information is never sold, rented, or added to marketing mailing lists.',
    ],
  },
  {
    heading: 'Storage and delivery',
    paragraphs: [
      'Submitted inquiries are stored securely in a private MongoDB database and delivered to my inbox via Brevo transactional email. Both providers are used purely to store and route your message reliably.',
    ],
  },
  {
    heading: 'Cookies and tracking',
    paragraphs: [
      'This site does not run third-party advertising trackers, behavioral profiling scripts, or marketing cookies. Motion preferences and interactive features operate directly inside your browser.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'If you have submitted an inquiry and would like a copy of what was saved, want something corrected, or want your message permanently removed, send a quick email to ridamsatkar1@gmail.com and I will take care of it promptly.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      accent="Policy."
      updated="January 2027"
      intro="Plain-English notes on the minimal data this portfolio collects when you reach out—and how it stays private."
      sections={SECTIONS}
    />
  );
}
