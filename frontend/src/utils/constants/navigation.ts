import type { IconType } from 'react-icons';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

export type FooterLink = {
  href: string;
  label: string;
  badge?: string;
};

export type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Product',
    links: [
      { href: '#features', label: 'Features' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#platform', label: 'Platform' },
      { href: '#security', label: 'Security' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '#docs', label: 'Documentation' },
      { href: '#api', label: 'API Reference' },
      { href: '#changelog', label: 'Changelog', badge: 'New' },
      { href: '#status', label: 'Status' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#blog', label: 'Blog' },
      { href: '#careers', label: 'Careers' },
      { href: '#community', label: 'Community' },
      { href: '#partnerships', label: 'Partnerships' },
      { href: '#contact', label: 'Contact' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { href: '#privacy', label: 'Privacy Policy' },
  { href: '#terms', label: 'Terms of Service' },
];

export type SocialLink = {
  href: string;
  label: string;
  icon: IconType;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { href: 'https://github.com', label: 'GitHub', icon: FiGithub },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: FiLinkedin },
  { href: 'https://twitter.com', label: 'X', icon: FiTwitter },
];
