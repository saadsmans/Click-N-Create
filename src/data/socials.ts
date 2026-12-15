export interface SocialLink {
  name: string;
  url: string;
  label: string;
  iconName: string;
}

export const CONTACT_CHANNELS = {
  companyName: 'Click N Create',
  brandName: 'Click N Create · Saad M',
  founderName: 'Saad M',
  role: 'Freelance Web Developer & Designer',
  email: 'saadm.clickncreate@gmail.com',
  phone: '+44 7927 548123',
  indiaPhone: '+91 9265129400',
  whatsappUrl: 'https://wa.me/447927548123',
  linkedinUrl: 'https://www.linkedin.com/in/saad-m-aa54bb375?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagramUrl: 'https://www.instagram.com/saads.125?exln=aXEyZnduNGc3dThj',
  instagramHandle: '@saads.125',
  hourlyRate: '£35/hr',
  pricingNote: 'Custom fixed milestone packages available based on project scope',
  availability: 'Currently available for new freelance projects',
  turnaround: 'Direct reply from Saad within 24 hours'
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    label: 'Connect with Saad M on LinkedIn',
    url: 'https://www.linkedin.com/in/saad-m-aa54bb375?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    iconName: 'Linkedin'
  },
  {
    name: 'Instagram',
    label: 'Follow @saads.125 on Instagram',
    url: 'https://www.instagram.com/saads.125?exln=aXEyZnduNGc3dThj',
    iconName: 'Instagram'
  },
  {
    name: 'WhatsApp',
    label: 'Direct WhatsApp (+44 7927 548123)',
    url: 'https://wa.me/447927548123',
    iconName: 'MessageSquare'
  },
  {
    name: 'Email',
    label: 'saadm.clickncreate@gmail.com',
    url: 'mailto:saadm.clickncreate@gmail.com',
    iconName: 'Mail'
  }
];
