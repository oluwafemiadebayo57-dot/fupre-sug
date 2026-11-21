import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, FolderKanban, MessageSquare, Newspaper, Handshake, 
  ArrowRight, Shield, Target, Heart, Loader2, X, Eye, Rocket, MessageCircle
} from 'lucide-react';
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import sugLogo from '../assets/sug-logo.png';

const stats = [
  { label: "Executive Members", value: "11", icon: Users },
  { label: "Active Projects", value: "3+", icon: FolderKanban },
  { label: "Complaint Response", value: "48hrs", icon: Shield },
  { label: "Students Represented", value: "1000s", icon: Heart },
];

const quickLinks = [
  { to: "/executives", label: "Meet the Executives", desc: "Current and past leaders serving FUPRE students.", icon: Users },
  { to: "/projects", label: "Projects & Achievements", desc: "See what's ongoing and what's been delivered.", icon: FolderKanban },
  { to: "/complaints", label: "Submit a Complaint", desc: "Anonymous. Tracked. Reviewed within 48 hours.", icon: MessageSquare },
  { to: "/news", label: "Latest News", desc: "Official announcements from the Union.", icon: Newspaper },
];

export default function Home() {
  const [latestNews, setLatestNews] = useState([]);
  const [partners, setPartners] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  
  const [showPopup, setShowPopup] = useState(false);
  const [popupNews, setPopupNews] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const newsQuery = query(collection(db, "news"), orderBy("date", "desc"));
        const newsSnapshot = await getDocs(newsQuery);
        const newsData = newsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLatestNews(newsData.slice(0, 3));

        if (newsData.length > 0) {
          setPopupNews(newsData[0]);
          setTimeout(() => setShowPopup(true), 1500); 
        }

        const partnersSnapshot = await getDocs(collection(db, "partners"));
        setPartners(partnersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoadingData(false);
      }
    };
    fetchHomeData();
  }, []);

  return (
    <div className="overflow-hidden">
      
      {showPopup && popupNews && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-500">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative transform transition-all duration-500 scale-100 opacity-100 border border-gray-100">
            <div className="bg-fupre-navy p-4 flex justify-between items-center">
              <span className="text-fupre-gold font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                <Newspaper size={16} /> Breaking News
              </span>
              <button onClick={() => setShowPopup(false)} className="text-white/70 hover:text-white transition bg-white/10 rounded-full p-1">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              {popupNews.imageUrl && (
                <img src={popupNews.imageUrl} alt="News" className="w-full h-48 object-contain bg-gray-50 rounded-lg mb-4" />
              )}
              <h2 className="text-xl font-bold text-gray-800 mb-2 leading-tight">{popupNews.title}</h2>
              <p className="text-sm text-gray-600 mb-6">{popupNews.excerpt}</p>
              <Link to="/news" onClick={() => setShowPopup(false)} className="block text-center w-full bg-fupre-gold text-fupre-navy font-bold py-3 rounded-lg hover:bg-yellow-500 hover:scale-[1.02] transition-all duration-300 shadow-lg">
                Read Full Article
              </Link>
            </div>
          </div>
        </div>
      )}

      <section className="relative min-h-[90vh] flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-fupre-navy to-black text-white overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-fupre-gold rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-center">
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-full p-4 shadow-[0_0_40px_rgba(245,180,0,0.3)] ring-2 ring-fupre-gold/50 w-28 h-28 md:w-36 md:h-36 flex items-center justify-center animate-[bounce_4s_infinite]">
              <img src={sugLogo} alt="FUPRE SUG Logo" className="w-full h-full object-contain drop-shadow-xl" />
            </div>
          </div>

          <span className="inline-block bg-fupre-gold/20 backdrop-blur-sm text-fupre-gold text-xs font-bold uppercase tracking-[0.2em] px-6 py-2 rounded-full mb-6 border border-fupre-gold/30 hover:scale-105 transition-transform cursor-default">
            Team Aurora 2025/2026
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tight drop-shadow-2xl">
            The Official Voice of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fupre-gold via-yellow-200 to-fupre-gold animate-pulse">
              FUPRE Students
            </span>
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-base md:text-xl font-light leading-relaxed">
            The Student Union Government of the Federal University of Petroleum Resources, Effurun — bridging students and management with transparency and action.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/complaints" className="group bg-fupre-gold text-fupre-navy px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(245,180,0,0.4)] inline-flex items-center justify-center gap-2">
              <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" /> Submit a Complaint
            </Link>
            <Link to="/executives" className="bg-white/5 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2">
              Meet the Executives <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white grid grid-cols-2 md:grid-cols-4 gap-6 p-8">
          {stats.map(s => (
            <div key={s.label} className="text-center group cursor-default">
              <div className="bg-fupre-navy/5 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 group-hover:bg-fupre-navy group-hover:text-fupre-gold transition-colors duration-300">
                <s.icon className="text-fupre-navy group-hover:text-fupre-gold transition-colors" size={28} />
              </div>
              <p className="text-3xl md:text-4xl font-black text-fupre-navy mb-1 group-hover:scale-110 transition-transform">{s.value}</p>
              <p className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-fupre-navy mb-2 text-center">What You Can Do Here</h2>
        <p className="text-gray-600 text-center mb-12 text-lg">Everything the SUG offers, beautifully organized in one place.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {quickLinks.map(q => (
            <Link key={q.to} to={q.to} className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-fupre-navy to-blue-900 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              <div className="bg-fupre-navy/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                <q.icon className="text-fupre-navy group-hover:text-fupre-gold transition-colors" size={28} />
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-white transition-colors">{q.label}</h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">{q.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-gray-50 to-white py-24 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-fupre-navy mb-4">Our Vision & Mission</h2>
            <p className="text-gray-600 text-lg">Guided by the official FUPRE SUG Constitution.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border-t-8 border-fupre-gold hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-fupre-gold/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="text-fupre-gold" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-fupre-navy mb-4">The Vision</h3>
              <p className="text-gray-600 leading-relaxed text-lg italic">
                "To be the Premier International Institution with state-of-the-art facilities to provide for the Petroleum and allied sectors, world-class education, training, research, consultancy and extension services."
              </p>
            </div>

            <div className="bg-fupre-navy p-10 rounded-3xl shadow-xl border-t-8 border-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-bl-full"></div>
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Rocket className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">The Mission</h3>
              <ul className="text-gray-300 space-y-3 text-sm leading-relaxed list-disc list-inside">
                <li>To create top quality human resource to enhance local content in the Oil & Gas sector.</li>
                <li>To design, develop and deliver cutting edge education and training programs.</li>
                <li>To engage in research, consultancy and development activities.</li>
                <li>To promote peace, goodwill, unity and mutual understanding amongst all students.</li>
                <li>To protect the overall interest of the students in all judicious matters.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {partners.length > 0 && (
        <section className="bg-gray-50 border-t border-gray-200 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-10">
              Trusted by our Partners
            </p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
              {partners.map(p => (
                <a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer" className="grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-500 hover:scale-110" title={p.name}>
                  <img src={p.logo} alt={p.name} className="h-12 md:h-16 w-auto object-contain" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHATSAPP CHANNEL CTA */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center gap-6 shadow-2xl hover:scale-[1.02] transition-transform duration-500">
          <MessageCircle size={64} className="shrink-0" />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Join Our Official WhatsApp Channel</h2>
            <p className="text-green-50 text-sm md:text-base">Get instant updates on SUG events, news, and important announcements directly on your phone.</p>
          </div>
          <a href="https://whatsapp.com/channel/0029VawBf5TG8l5Ig8kPoH46" target="_blank" rel="noopener noreferrer" className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition shadow-lg whitespace-nowrap">
            Join Channel
          </a>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="relative bg-fupre-navy rounded-3xl p-10 md:p-16 text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent"></div>
          <Handshake size={80} className="text-fupre-gold shrink-0 relative z-10" />
          <div className="flex-1 text-center md:text-left relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Interested in Partnering With Us?</h2>
            <p className="text-gray-300 text-lg">Put your brand in front of thousands of FUPRE students and support student initiatives.</p>
          </div>
          <Link to="/partner" className="relative z-10 bg-fupre-gold text-fupre-navy px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-500 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(245,180,0,0.3)] whitespace-nowrap">
            See Packages
          </Link>
        </div>
      </section>
    </div>
  );
}