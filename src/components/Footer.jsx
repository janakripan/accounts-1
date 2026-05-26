import React from 'react';

const GearLogoIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zm0-5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
    <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46.2 14.25 0 14 0h-4c-.25 0-.46.2-.49.44l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.44.49.44h4c.25 0 .46-.2.49-.44l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65z" />
  </svg>
);

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function Footer() {
  const footerGroups = [
    {
      title: 'Features',
      links: [
        'Payment Link',
        'Recurring Billing',
        'Invoicing',
        'Checkout',
        'Integrations',
        'Pricing'
      ]
    },
    {
      title: 'Solutions',
      links: [
        'eCommerce',
        'Finance Automation',
        'Crypto',
        'Global Business',
        'Marketplaces'
      ]
    },
    {
      title: 'Resources',
      links: [
        'Tutorials',
        'Blog',
        'Community',
        'Privacy Policy'
      ]
    },
    {
      title: 'About',
      links: [
        'Company',
        'Careers',
        'FAQ',
        'Contact Us'
      ]
    }
  ];

  return (
    <footer className="bg-white py-12 md:py-16 px-4 md:px-8 lg:px-12 text-slate-600 border-t border-slate-100">
      <div className="mx-auto max-w-7xl">
        
        {/* Main Columns Grid - stretch ensures equal height columns for perfect alignment */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch text-left">
          
          {/* Column 1: Logo & Copyright */}
          <div className="flex flex-col justify-between min-h-[220px] md:border-r md:border-slate-100 md:pr-8">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900">
              <GearLogoIcon className="h-5 w-5 text-slate-900" />
              <span className="font-extrabold text-xl text-slate-900">Finto</span>
            </a>
            {/* Copyright */}
            <div className="mt-8 text-xs font-semibold text-slate-400">
              © 2023 Finto. All right reserved
            </div>
          </div>

          {/* Column 2: Features */}
          <div className="md:border-r md:border-slate-100 md:pr-8 md:pl-4">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-5">
              {footerGroups[0].title}
            </h4>
            <ul className="flex flex-col gap-3">
              {footerGroups[0].links.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-xs font-bold text-slate-800 hover:text-green-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="md:border-r md:border-slate-100 md:pr-8 md:pl-4">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-5">
              {footerGroups[1].title}
            </h4>
            <ul className="flex flex-col gap-3">
              {footerGroups[1].links.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-xs font-bold text-slate-800 hover:text-green-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="md:border-r md:border-slate-100 md:pr-8 md:pl-4">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-5">
              {footerGroups[2].title}
            </h4>
            <ul className="flex flex-col gap-3">
              {footerGroups[2].links.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-xs font-bold text-slate-800 hover:text-green-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: About & Social Icons */}
          <div className="flex flex-col justify-between min-h-[220px] md:pl-4">
            <div>
              <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-5">
                {footerGroups[3].title}
              </h4>
              <ul className="flex flex-col gap-3">
                {footerGroups[3].links.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-xs font-bold text-slate-800 hover:text-green-700 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Social Icons aligned to right side at the bottom of the column */}
            <div className="mt-8 flex items-center justify-end gap-5 text-slate-400">
              <a href="#" className="hover:text-slate-900 transition-colors">
                <LinkedInIcon className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="hover:text-slate-900 transition-colors">
                <TwitterIcon className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="hover:text-slate-900 transition-colors">
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
