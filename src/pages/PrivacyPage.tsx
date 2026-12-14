import React from 'react';
import { Container } from '../components/ui';
import { Link, useDocumentTitle } from '../router';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => <section className="border-t border-line py-10"><h2 className="text-lg font-semibold">{title}</h2><div className="mt-3 space-y-4 leading-relaxed text-muted">{children}</div></section>;

export const PrivacyPage: React.FC = () => {
  useDocumentTitle('Privacy — Voca', 'How the Voca website and desktop app handle information. Voca is local-first, with optional cloud text polishing controlled by you.');
  return <section className="pt-16 pb-28 sm:pt-24"><Container className="max-w-3xl">
    <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal-text">Voca / Privacy</p>
    <h1 className="font-display mt-4 text-5xl leading-[1.02] tracking-[-0.03em] sm:text-7xl">Your voice stays yours.</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">This policy explains what happens when you visit voca.tools or use Voca for desktop. The short version: dictation runs on your computer. Optional AI polishing sends text to the service you choose.</p>
    <p className="mt-5 text-sm text-subtle">Last updated: December 14, 2026</p>

    <div className="mt-12">
      <Section title="The voca.tools website"><p>The website does not ask you to create an account and does not include advertising trackers or third-party ad cookies. It uses privacy-friendly, cookieless Vercel Web Analytics solely to measure aggregate page views and visitor counts. The web hosting provider may also process basic technical request data, such as an IP address and browser details, to deliver and protect the site. Downloads link to GitHub Releases; speech model files are fetched from their listed providers.</p></Section>
      <Section title="Microphone audio and transcripts"><p>Voca records audio when you start a dictation. Audio is processed on your computer by the selected speech model. Dictation history and preferences are stored locally in Voca’s app data folder. Voca does not require an account to dictate.</p><p>Voca does not send your microphone audio to its maintainers. If you choose to share logs or a recording in a support request, that information is shared by you with the destination you select.</p></Section>
      <Section title="Optional AI Polish"><p>AI Polish is off unless you enable and configure it. When enabled, Voca sends the transcript text, your prompt and the request details needed to the AI provider and model configured by you. That provider handles the request under its own privacy terms. Do not send sensitive text unless you are comfortable with that provider processing it.</p><p>Your API key is saved in Voca’s local settings so the feature can work. Review the provider’s terms and key controls if you stop using the integration.</p></Section>
      <Section title="Model downloads and third parties"><p>Speech model downloads come from the model sources shown in Voca. When your computer downloads a model, the hosting provider receives a standard network request. Voca does not control those providers’ privacy practices.</p></Section>
      <Section title="Your choices and local data"><p>You can leave AI Polish disabled, remove downloaded models, clear local history, or uninstall Voca. Settings, history and model files are kept in Voca’s local app data folder. See <Link to="/docs/privacy" className="text-teal-text underline underline-offset-4">Privacy and local files</Link> for folder locations.</p></Section>
      <Section title="Children and changes"><p>Voca is general-purpose desktop software and does not knowingly collect children’s personal information through an account. This policy may be updated as the website or app changes; the date above will be updated when that happens.</p></Section>
      <Section title="Questions"><p>For a privacy question, contact the project through <a className="text-teal-text underline underline-offset-4" href="https://github.com/oceands/Voca/issues" target="_blank" rel="noreferrer">Voca’s GitHub Issues</a>. Please do not post private transcripts, recordings, API keys or other sensitive data in a public issue.</p></Section>
    </div>
  </Container></section>;
};
