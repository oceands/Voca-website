import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_REPO_URL } from '../config/releases';
import { Link } from '../router';
import { AcousticBlossomLogo } from './AcousticBlossomLogo';

const Column: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => <div><h2 className="font-mono text-[10px] uppercase tracking-[.16em] text-subtle">{title}</h2><div className="mt-4 flex flex-col items-start gap-3 text-sm text-muted">{children}</div></div>;

export const Footer: React.FC<{ onOpenLicenses: () => void }> = ({ onOpenLicenses }) => <footer className="site-footer border-t border-line"><div className="mx-auto grid max-w-[1120px] gap-12 px-6 py-14 sm:grid-cols-2 md:grid-cols-5 md:gap-10">
  <div className="sm:col-span-2"><Link to="/" aria-label="Voca home" className="inline-flex items-center gap-3"><AcousticBlossomLogo size={26} variant="light" animated={false}/><span className="text-sm font-semibold text-fg">Voca</span></Link><p className="mt-4 max-w-xs text-sm leading-relaxed text-subtle">Private voice typing for Windows and macOS. Your words stay yours.</p><p className="mt-8 text-xs text-subtle">© {new Date().getFullYear()} Voca. Open source under MIT.</p></div>
  <Column title="Product"><Link to="/download" className="hover:text-fg">Download Voca</Link><Link to="/docs" className="hover:text-fg">Documentation</Link><Link to="/about" className="hover:text-fg">About Voca</Link></Column>
  <Column title="Explore"><a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-fg">GitHub <ArrowUpRight size={13}/></a><a href={`${GITHUB_REPO_URL}/issues`} target="_blank" rel="noreferrer" className="hover:text-fg">Contact / report an issue</a><button type="button" onClick={onOpenLicenses} className="hover:text-fg">Open-source licenses</button></Column>
  <Column title="Privacy"><Link to="/privacy" className="hover:text-fg">Privacy policy</Link><Link to="/docs/privacy" className="hover:text-fg">Local files</Link></Column>
</div></footer>;
