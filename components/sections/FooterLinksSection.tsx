"use client";
import FadeIn from "@/components/animations/FadeIn";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vertexia-io-b03923410/",
    icon: "linkedin",
  },
  {
    label: "X",
    href: "https://x.com/vertexia_agency",
    icon: "x",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61589778596884",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vertexia_agency/",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923172981931",
    icon: "whatsapp",
  },
];

const SocialIcon = ({ icon }: { icon: string }) => {
  const icons: { [key: string]: React.ReactNode } = {
    linkedin: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
      </svg>
    ),
    x: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.654l-5.207-6.807-5.974 6.807H2.882l7.732-8.835L1.227 2.25h6.802l4.713 6.231 5.48-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    facebook: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    instagram: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
      </svg>
    ),
    whatsapp: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  };
  return <>{icons[icon]}</>;
};

export default function FooterLinksSection() {
  return (
    <footer className="bg-black text-white/70" id="company">
      <FadeIn>
        {/* Main Footer Section */}
        <div className="px-4 sm:px-6 py-8 sm:py-12">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-4 md:gap-1">
              {/* Left Section - Brand */}
              <div className="col-span-2 md:col-span-1 mb-6 sm:mb-0">
                <h3 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-white mb-4 tracking-[0.3em]" style={{ fontFamily: 'Montserrat, sans-serif' }}>VERTEXIA</h3>
                <p className="text-xs sm:text-sm text-white/60 mb-6 leading-relaxed">
                  Vertexia is a custom website development agency for small businesses. Building professional websites and ecommerce stores.
                </p>
                
                {/* Social Media Icons */}
                <div className="flex gap-3">
                  {socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="text-white/50 hover:text-white transition"
                    >
                      <SocialIcon icon={item.icon} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Product Section */}
              <div className="md:ml-8 mb-4 md:mb-0">
                <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3">Product</h4>
                <ul className="space-y-2">
                  <li><a href="/pricing" className="text-white/60 hover:text-white transition text-sm">Pricing</a></li>
                  <li><a href="/website-examples" className="text-white/60 hover:text-white transition text-sm">Examples</a></li>
                  <li><a href="#" className="text-white/60 hover:text-white transition text-sm">Help</a></li>
                  <li><a href="/faqs" className="text-white/60 hover:text-white transition text-sm">FAQs</a></li>
                </ul>
              </div>

              {/* Company Section */}
              <div className="mb-4 md:mb-0">
                <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3">Company</h4>
                <ul className="space-y-2">
                  <li><a href="/about-us" className="text-white/60 hover:text-white transition text-sm">About Us</a></li>
                  <li><a href="#" className="text-white/60 hover:text-white transition text-sm">Careers</a></li>
                  <li><a href="/blogs" className="text-white/60 hover:text-white transition text-sm">Blog</a></li>
                </ul>
              </div>

              {/* Legal Section */}
              <div className="mb-4 md:mb-0">
                <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3">Legal</h4>
                <ul className="space-y-2">
                  <li><a href="/terms-and-conditions" className="text-white/60 hover:text-white transition text-sm">Terms & Conditions</a></li>
                  <li><a href="/privacy-policy" className="text-white/60 hover:text-white transition text-sm">Privacy Policy</a></li>
                  <li><a href="/refund-policy" className="text-white/60 hover:text-white transition text-sm">Refund Policy</a></li>
                </ul>
              </div>

              {/* Region Section */}
              <div>
                <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3">Region</h4>
                <select className="w-full px-4 py-2 rounded bg-white/10 text-white/80 border border-white/20 text-sm hover:bg-white/20 transition cursor-not-allowed" disabled>
                  <option>Pakistan</option>
                </select>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/10 mt-6 sm:mt-8 pt-6 sm:pt-8">
              <p className="text-xs sm:text-sm text-white/50 text-center">© 2024–2025 Vertexia. All rights reserved.</p>
            </div>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
