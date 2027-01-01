import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Terms',
  description: 'Simple terms governing the use of this portfolio website and project inquiries.',
};

const SECTIONS = [
  {
    heading: 'Use of this site',
    paragraphs: [
      'This portfolio showcases design, engineering, and software work by Ridam Satkar. You are welcome to browse, share links to pages, and download the resume PDF for personal evaluation, hiring, or project research.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'Unless stated otherwise, all original copy, visual identity, custom layouts, animations, photographs, and source code presented on this site belong to Ridam Satkar. Please do not republish, resell, or pass off the work as your own without written permission.',
    ],
  },
  {
    heading: 'Inquiries and quotes',
    paragraphs: [
      'Submitting the project brief form starts a conversation—it does not create a binding contract or reserve a build slot. Scope, pricing, deliverables, timelines, and payment terms are confirmed separately in a written agreement before work begins.',
    ],
  },
  {
    heading: 'External links',
    paragraphs: [
      'Pages may link out to third-party sites such as GitHub, LinkedIn, LeetCode, or live client projects. Those sites operate under their own privacy policies and terms, which I do not control.',
    ],
  },
  {
    heading: 'Updates to these terms',
    paragraphs: [
      'These terms may be revised occasionally as the portfolio evolves. Continued use of the site after updates are posted means you accept the latest version.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of"
      accent="Use."
      updated="January 2027"
      intro="Clear, straightforward expectations for browsing this portfolio, sharing work, and starting a project conversation."
      sections={SECTIONS}
    />
  );
}
