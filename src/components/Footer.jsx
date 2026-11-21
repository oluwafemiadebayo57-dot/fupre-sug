import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Footer() {
  const [settings, setSettings] = useState({
    phone: "0702 602 5173",
    email: "sug@fupre.edu.ng",
    whatsapp: "https://whatsapp.com/channel/0029VawBf5TG8l5Ig8kPoH46",
    address: "FUPRE, Effurun, Delta State"
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, "settings", "contact"));
        if (docSnap.exists()) {
          setSettings(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching footer settings:", error);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="bg-fupre-navy text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg text-fupre-gold mb-3">FUPRE SUG</h3>
          <p className="text-sm text-gray-300">
            The official Student Union Government of the Federal University of Petroleum Resources, Effurun.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg text-fupre-gold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#/executives" className="hover:text-fupre-gold transition">Executives</a></li>
            <li><a href="#/projects" className="hover:text-fupre-gold transition">Projects</a></li>
            <li><a href="#/complaints" className="hover:text-fupre-gold transition">Submit a Complaint</a></li>
            <li><a href="#/constitution" className="hover:text-fupre-gold transition">Constitution</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg text-fupre-gold mb-3">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-fupre-gold shrink-0" /> 
              <span>{settings.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-fupre-gold shrink-0" /> 
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-fupre-gold transition">{settings.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-fupre-gold shrink-0" /> 
              <a href={`mailto:${settings.email}`} className="hover:text-fupre-gold transition">{settings.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-fupre-gold shrink-0" /> 
              <a href={settings.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-fupre-gold transition">
                Join WhatsApp Channel
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} FUPRE Student Union Government. All rights reserved.
      </div>
    </footer>
  );
}