import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100 mt-0">
      <div className="container-x py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-topaz-400 to-topaz-600 flex items-center justify-center text-white font-display font-bold">T</div>
            <span className="font-display font-bold text-xl text-white">Topaz<span className="text-topaz-400">Digital</span></span>
          </div>
          <p className="text-sm text-navy-200 leading-relaxed">Kenya's digital growth partner. Web design, development, SEO, hosting, domains and all Kenyan cyber services under one roof.</p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-topaz-500 transition"><I size={16} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {["Web Design", "eCommerce", "SEO", "Mobile Apps", "Hosting", "Domains"].map(s => (
              <li key={s}><Link to="/services" className="hover:text-topaz-400 transition">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-white mb-4">Cyber Services</h4>
          <ul className="space-y-2 text-sm">
            {["KRA Filing", "eCitizen", "TSC", "NTSA", "NHIF/SHA", "HELB"].map(s => (
              <li key={s}><Link to="/cyber" className="hover:text-topaz-400 transition">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Phone size={15} className="text-topaz-400" /> +254 723 744 915</li>
            <li className="flex items-center gap-2"><Mail size={15} className="text-topaz-400" /> info@topazdigital.co.ke</li>
            <li className="flex items-center gap-2"><MapPin size={15} className="text-topaz-400" /> Nairobi, Kenya</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col sm:flex-row justify-between text-xs text-navy-300 gap-2">
          <p>© {new Date().getFullYear()} Topaz Digital. All rights reserved. topazdigital.co.ke</p>
          <p>Built with care in Kenya.</p>
        </div>
      </div>
    </footer>
  );
}