const socials = [
  {
    label: "LinkedIn",
    href: "#",
    icon: "linkedin",
  },
  {
    label: "YouTube",
    href: "#",
    icon: "youtube",
  },
  {
    label: "X",
    href: "https://x.com/vertexiadev",
    icon: "x",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61589778596884",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vertexia.io/",
    icon: "instagram",
  },
];

const SocialIcon = ({ icon }: { icon: string }) => {
  const icons: { [key: string]: React.ReactNode } = {
    linkedin: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
      </svg>
    ),
    youtube: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    x: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.654l-5.207-6.807-5.974 6.807H2.882l7.732-8.835L1.227 2.25h6.802l4.713 6.231 5.48-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    facebook: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    instagram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 7.313c.357 0 .647.29.647.647v1.294c0 .357-.29.647-.647.647h-1.294c-.357 0-.647-.29-.647-.647V7.96c0-.357.29-.647.647-.647h1.294zm3.506 1.896c.189.568.289 1.17.289 1.791v5.494c0 1.933-1.567 3.501-3.501 3.501H7.265c-1.934 0-3.501-1.568-3.501-3.501V10.588a3.523 3.523 0 0 1 .286-1.379 3.469 3.469 0 0 1 2.957-1.849h7.986a3.469 3.469 0 0 1 3.454 3.849zm-1.672 5.083a1.832 1.832 0 1 1 0-3.664 1.832 1.832 0 0 1 0 3.664z" />
      </svg>
    ),
  };
  return <>{icons[icon]}</>;
};

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] px-6 py-16 text-white/70" id="company">
      <div className="mx-auto max-w-[1400px]">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Left Section - Brand & Description */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-white mb-3 tracking-[0.2em]">VERTEXIA</h3>
            <p className="text-sm text-white/60 mb-6 leading-relaxed">
              Vertexia is a custom website development agency for small businesses. Building professional websites and ecommerce stores.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-4">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-white/50 hover:text-white transition duration-300"
                >
                  <SocialIcon icon={item.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Center Sections - Links */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="/pricing" className="text-white/60 hover:text-white transition">Pricing</a></li>
              <li><a href="/website-examples" className="text-white/60 hover:text-white transition">Examples</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition">Help</a></li>
              <li><a href="/faqs" className="text-white/60 hover:text-white transition">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="/about-us" className="text-white/60 hover:text-white transition">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition">Careers</a></li>
              <li><a href="/blogs" className="text-white/60 hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/terms-and-conditions" className="text-white/60 hover:text-white transition">Terms & Conditions</a></li>
              <li><a href="/privacy-policy" className="text-white/60 hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/refund-policy" className="text-white/60 hover:text-white transition">Refund Policy</a></li>
            </ul>
          </div>

          {/* Right Section - Account & Region */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">Region</h4>
            <select className="w-full px-3 py-2 rounded bg-white/10 text-white/80 border border-white/20 text-sm hover:bg-white/20 transition cursor-pointer">
              <option>Pakistan</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-6">
          <p className="text-sm text-white/50 text-center">© 2024–2025 Vertexia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}