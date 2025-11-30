import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a1128] border-t border-[#1a2332] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-[#f0f4f8] mb-4">SleepoverZz</h3>
            <p className="text-[#f0f4f8]/70 mb-4 max-w-md">
              Crafting the coziest oversized hoodies for your ultimate comfort. 
              Dream big, stay cozy.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-[#b8a9ff] hover:text-[#d4c9ff] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="text-[#b8a9ff] hover:text-[#d4c9ff] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
              <a
                href="#"
                className="text-[#b8a9ff] hover:text-[#d4c9ff] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#f0f4f8] font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[#f0f4f8] font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[#f0f4f8]/70 hover:text-[#b8a9ff] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#1a2332] pt-8 text-center">
          <p className="text-[#f0f4f8]/60">
            © {new Date().getFullYear()} SleepoverZz. All rights reserved. Made with ❤️ for cozy nights.
          </p>
        </div>
      </div>
    </footer>
  );
}
