import { useState, useEffect } from 'react';
import { CheckCircle2, Mail, Handshake, TrendingUp, Loader2 } from 'lucide-react';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { sponsorshipTiers } from '../data/sponsors';
import PageHeader from '../components/page';

export default function Partner() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "partners"));
        setPartners(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching partners:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPartners();
  }, []);

  return (
    <div className="pb-10">
      <PageHeader 
        title="Partner With FUPRE SUG" 
        subtitle="Reach thousands of students. Sponsor the Union and put your brand in front of future leaders." 
        icon={Handshake} 
      />

      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-gray-100">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-gray-600 text-lg">
              Reach thousands of engaged FUPRE students. Sponsor the Student Union Government and put your brand in front of the next generation of engineers, scientists, and leaders.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 rounded-xl p-6 text-center border hover:shadow-md transition">
              <TrendingUp className="mx-auto text-fupre-navy mb-3" size={32} />
              <h3 className="font-bold text-gray-800 mb-1">Direct Access</h3>
              <p className="text-sm text-gray-600">Reach thousands of students through the official SUG website and events.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 text-center border hover:shadow-md transition">
              <Handshake className="mx-auto text-fupre-navy mb-3" size={32} />
              <h3 className="font-bold text-gray-800 mb-1">Long-Term Visibility</h3>
              <p className="text-sm text-gray-600">Your brand stays visible for the full academic session — not just one event.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 text-center border hover:shadow-md transition">
              <CheckCircle2 className="mx-auto text-fupre-navy mb-3" size={32} />
              <h3 className="font-bold text-gray-800 mb-1">Trusted Platform</h3>
              <p className="text-sm text-gray-600">Align your brand with the official student body of FUPRE.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-fupre-navy mb-8 text-center border-t pt-10">Sponsorship Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {sponsorshipTiers.map(tier => (
              <div key={tier.id} className={`bg-white rounded-xl shadow-lg overflow-hidden border-2 transition hover:shadow-2xl ${tier.featured ? 'border-fupre-gold scale-105' : 'border-transparent'}`}>
                {tier.featured && <div className="bg-fupre-gold text-fupre-navy text-xs font-bold text-center py-1 uppercase tracking-wider">Most Popular</div>}
                <div className={`bg-gradient-to-br ${tier.color} text-white p-6`}>
                  <h3 className="font-bold text-xl mb-1">{tier.name}</h3>
                  <p className="text-3xl font-black mb-1">{tier.price}</p>
                  <p className="text-xs opacity-90">{tier.duration}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {tier.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 size={16} className="text-fupre-navy mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="mailto:sug@fupre.edu.ng?subject=Partnership%20Inquiry" className={`block text-center py-3 rounded-lg font-bold transition ${tier.featured ? 'bg-fupre-gold text-fupre-navy hover:bg-yellow-500 shadow-md' : 'bg-fupre-navy text-white hover:bg-fupre-light shadow-md'}`}>
                    Become a Partner
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="animate-spin text-fupre-navy" size={32} /></div>
        ) : partners.length > 0 ? (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-fupre-navy mb-6 text-center">Our Official Partners</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
              {partners.map(p => (
                <a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer" className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col items-center justify-center hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                  <img src={p.logo} alt={p.name} className="max-h-16 object-contain mb-3 grayscale group-hover:grayscale-0 transition duration-300" />
                  <p className="font-bold text-gray-700 text-sm">{p.name}</p>
                  <span className="text-[10px] font-bold text-fupre-gold uppercase tracking-wider mt-1">{p.tier} Partner</span>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <div className="bg-fupre-navy text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <Mail className="mx-auto mb-4 text-fupre-gold" size={48} />
          <h3 className="text-2xl font-bold mb-3">Ready to partner with us?</h3>
          <p className="text-gray-300 text-base mb-8">Reach out to discuss a custom package that fits your brand.</p>
          <a href="mailto:sug@fupre.edu.ng?subject=Partnership%20Inquiry" className="inline-block bg-fupre-gold text-fupre-navy px-8 py-3 rounded-xl font-bold hover:bg-yellow-500 transition shadow-lg hover:scale-105">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}