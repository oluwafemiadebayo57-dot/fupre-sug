import { useState, useEffect } from 'react';
import { Mail, User, MessageCircle, Loader2, Landmark, Scale, Gavel, Users, Instagram, Linkedin, Music } from 'lucide-react';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import PageHeader from '../components/PageHeader'; // Change to './page' if you renamed it!

function ExecutiveCard({ exec }) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = exec.photo && !imgError;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col">
      <div className="h-64 bg-gradient-to-br from-fupre-navy to-fupre-light flex items-center justify-center relative">
        {showPhoto ? (
          <img src={exec.photo} alt={exec.name} className="w-full h-full object-cover object-top" onError={() => setImgError(true)} />
        ) : (
          <User size={72} className="text-white/50" />
        )}
        <span className="absolute bottom-2 left-2 bg-fupre-gold text-fupre-navy text-xs font-bold px-3 py-1 rounded-full shadow">
          {exec.position}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-base text-gray-800 leading-snug">{exec.name}</h3>
        {exec.level && exec.department && (
          <p className="text-xs text-gray-500 mt-1">{exec.level} — {exec.department}</p>
        )}
        
        {/* Social & Contact Icons */}
        <div className="flex flex-wrap items-center gap-3 mt-auto pt-3 border-t mt-3">
          {exec.email && (
            <a href={`mailto:${exec.email}`} className="text-gray-500 hover:text-fupre-navy transition" title="Email">
              <Mail size={16} />
            </a>
          )}
          {exec.whatsapp && (
            <a href={`https://wa.me/${exec.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-700 transition" title="WhatsApp">
              <MessageCircle size={16} />
            </a>
          )}
          {exec.instagram && (
            <a href={exec.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800 transition" title="Instagram">
              <Instagram size={16} />
            </a>
          )}
          {exec.linkedin && (
            <a href={exec.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 transition" title="LinkedIn">
              <Linkedin size={16} />
            </a>
          )}
          {exec.tiktok && (
            <a href={exec.tiktok} target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-700 transition" title="TikTok">
              <Music size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Executives() {
  const [executives, setExecutives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExecutives = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "executives"));
        setExecutives(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching executives:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchExecutives();
  }, []);

  if (loading) return <div className="min-h-[60vh] flex justify-center items-center"><Loader2 className="animate-spin text-fupre-navy" size={48} /></div>;

  const currentExecs = executives.filter(e => e.isCurrent === true);
  const pastExecs = executives.filter(e => e.isCurrent === false);

  // Group current executives by their official Arm of Government AND sort by Display Order
  const executiveArm = currentExecs
    .filter(e => e.arm === 'Student Executive Council' || e.arm === 'Executive')
    .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));

  const legislativeArm = currentExecs
    .filter(e => e.arm === 'Students Senate House' || e.arm === 'Legislative')
    .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));

  const judicialArm = currentExecs
    .filter(e => e.arm === 'Students Judiciary Council' || e.arm === 'Judicial')
    .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));

  return (
    <div className="pb-10">
      <PageHeader 
        title="SUG Leadership" 
        subtitle="Meet the dedicated leaders serving the FUPRE student body across all three arms of government." 
        icon={Users} 
      />
      
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        {currentExecs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg border">
            <p className="text-gray-500">Executive data is currently being updated. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-16">
            {executiveArm.length > 0 && (
              <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8 border-b pb-4">
                  <Landmark className="text-fupre-gold" size={32} />
                  <h2 className="text-2xl md:text-3xl font-bold text-fupre-navy">Student Executive Council (SEC)</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {executiveArm.map(e => <ExecutiveCard key={e.id} exec={e} />)}
                </div>
              </div>
            )}

            {legislativeArm.length > 0 && (
              <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8 border-b pb-4">
                  <Scale className="text-fupre-gold" size={32} />
                  <h2 className="text-2xl md:text-3xl font-bold text-fupre-navy">Students Senate House (SSH)</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {legislativeArm.map(e => <ExecutiveCard key={e.id} exec={e} />)}
                </div>
              </div>
            )}

            {judicialArm.length > 0 && (
              <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8 border-b pb-4">
                  <Gavel className="text-fupre-gold" size={32} />
                  <h2 className="text-2xl md:text-3xl font-bold text-fupre-navy">Students Judiciary Council (SJC)</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {judicialArm.map(e => <ExecutiveCard key={e.id} exec={e} />)}
                </div>
              </div>
            )}
          </div>
        )}

        {pastExecs.length > 0 && (
          <div className="mt-20 border-t pt-10">
            <h2 className="text-2xl font-bold text-fupre-navy mb-6">Past Executives Archive</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-75 grayscale hover:grayscale-0 transition duration-500">
              {pastExecs.map(e => (
                <div key={e.id} className="bg-white rounded-xl shadow-sm border p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                     {e.photo ? <img src={e.photo} className="w-full h-full object-cover" /> : <User size={24} className="m-auto mt-3 text-gray-400" />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm leading-tight">{e.name}</p>
                    <p className="text-xs text-fupre-navy font-semibold">{e.position}</p>
                    <p className="text-[10px] text-gray-500 mt-1">{e.tenure} Tenure</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}