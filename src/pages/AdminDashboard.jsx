import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { 
  collection, getDocs, doc, updateDoc, orderBy, query, addDoc, where, deleteDoc, getDoc, setDoc 
} from "firebase/firestore";
import { 
  LogOut, Loader2, CheckCircle2, Shield, MessageSquare, Newspaper, 
  CalendarDays, Image as ImageIcon, Ticket, UserPlus, Archive, 
  FolderKanban, Handshake, Trash2, Edit, Settings, Users
} from 'lucide-react';
import PageHeader from '../components/page';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [eventsList, setEventsList] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [partnersList, setPartnersList] = useState([]);
  const [rolesList, setRolesList] = useState([]);
  const [execsList, setExecsList] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();

  // --- EDIT STATES ---
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [editingEventId, setEditingEventId] = useState(null);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingPartnerId, setEditingPartnerId] = useState(null);
  const [editingExecId, setEditingExecId] = useState(null);

  // --- ADMIN ROLE STATE ---
  const [adminEmail, setAdminEmail] = useState('');
  const [adminRole, setAdminRole] = useState('Welfare Director');
  const [savingAdmin, setSavingAdmin] = useState(false);
  const [adminSuccess, setAdminSuccess] = useState(false);

  // --- SITE SETTINGS STATE ---
  const [siteSettings, setSiteSettings] = useState({ phone: '', email: '', whatsapp: '', address: '' });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // --- NEWS STATE ---
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState('Update');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsBody, setNewsBody] = useState('');
  const [newsImage, setNewsImage] = useState(null);
  const [publishingNews, setPublishingNews] = useState(false);
  const [newsSuccess, setNewsSuccess] = useState(false);

  // --- EVENT STATE ---
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventPrice, setEventPrice] = useState('Free');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [eventImage, setEventImage] = useState(null);
  const [publishingEvent, setPublishingEvent] = useState(false);
  const [eventSuccess, setEventSuccess] = useState(false);

  // --- EXECUTIVE STATE ---
  const [execName, setExecName] = useState('');
  const [execPosition, setExecPosition] = useState('');
  const [execArm, setExecArm] = useState('Student Executive Council');
  const [execLevel, setExecLevel] = useState('');
  const [execDept, setExecDept] = useState('');
  const [execWhatsapp, setExecWhatsapp] = useState('');
  const [execEmail, setExecEmail] = useState('');
  const [execDisplayOrder, setExecDisplayOrder] = useState(1);
  const [execInstagram, setExecInstagram] = useState('');
  const [execLinkedin, setExecLinkedin] = useState('');
  const [execTiktok, setExecTiktok] = useState('');
  const [execImage, setExecImage] = useState(null);
  const [publishingExec, setPublishingExec] = useState(false);
  const [execSuccess, setExecSuccess] = useState(false);
  const [archiving, setArchiving] = useState(false);

  // --- PROJECT STATE ---
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projStatus, setProjStatus] = useState('Ongoing');
  const [projProgress, setProjProgress] = useState(0);
  const [projImage1, setProjImage1] = useState(null);
  const [projImage2, setProjImage2] = useState(null);
  const [publishingProj, setPublishingProj] = useState(false);
  const [projSuccess, setProjSuccess] = useState(false);

  // --- PARTNER STATE ---
  const [partnerName, setPartnerName] = useState('');
  const [partnerLink, setPartnerLink] = useState('');
  const [partnerTier, setPartnerTier] = useState('Bronze');
  const [partnerLogo, setPartnerLogo] = useState(null);
  const [publishingPartner, setPublishingPartner] = useState(false);
  const [partnerSuccess, setPartnerSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const rolesSnapshot = await getDocs(collection(db, "roles"));
          const rolesData = rolesSnapshot.docs.map(doc => doc.data());
          const assignedRole = rolesData.find(r => r.email === user.email);
          
          if (assignedRole) setUserRole(assignedRole.role);
          else if (user.email === 'oluwafemiadebayo57@gmail.com') setUserRole('Executive Admin');
          else setUserRole('Pending Approval');
        } catch (error) {
          console.error("Error fetching roles:", error);
          setUserRole('Executive Admin');
        }
      } else {
        navigate('/admin');
      }
    });

    const fetchData = async () => {
      try {
        const compQuery = query(collection(db, "complaints"), orderBy("date", "desc"));
        setComplaints((await getDocs(compQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const tickQuery = query(collection(db, "tickets"), orderBy("date", "desc"));
        setTickets((await getDocs(tickQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const newsQuery = query(collection(db, "news"), orderBy("date", "desc"));
        setNewsList((await getDocs(newsQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const eventQuery = query(collection(db, "events"), orderBy("createdAt", "desc"));
        setEventsList((await getDocs(eventQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const projQuery = query(collection(db, "projects"), orderBy("date", "desc"));
        setProjectsList((await getDocs(projQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const partQuery = query(collection(db, "partners"), orderBy("date", "desc"));
        setPartnersList((await getDocs(partQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        const rolesQuery = query(collection(db, "roles"));
        setRolesList((await getDocs(rolesQuery)).docs.map(doc => ({ docId: doc.id, ...doc.data() })));

        // Fetch all executives without orderBy to prevent hiding old documents
        const execSnapshot = await getDocs(collection(db, "executives"));
        const execsData = execSnapshot.docs.map(doc => ({ docId: doc.id, ...doc.data() }));
        
        // Sort them in JavaScript (gives missing orders a default of 99)
        execsData.sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));
        setExecsList(execsData);
        
        const settingsSnap = await getDoc(doc(db, "settings", "contact"));
        if (settingsSnap.exists()) setSiteSettings(settingsSnap.data());
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const uploadToImgBB = async (file) => {
    if (!file) return "";
    const formData = new FormData();
    formData.append("image", file);
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`, { method: "POST", body: formData });
    const data = await response.json();
    if (data.success) return data.data.url;
    throw new Error("Image upload failed");
  };

  const handleSaveAdminRole = async (e) => {
    e.preventDefault(); setSavingAdmin(true); setAdminSuccess(false);
    try {
      const existing = rolesList.find(r => r.email.toLowerCase() === adminEmail.toLowerCase());
      if (existing) {
        await updateDoc(doc(db, "roles", existing.docId), { role: adminRole });
        setRolesList(prev => prev.map(r => r.email === adminEmail ? { ...r, role: adminRole } : r));
      } else {
        const newDoc = await addDoc(collection(db, "roles"), { email: adminEmail.toLowerCase(), role: adminRole });
        setRolesList(prev => [...prev, { docId: newDoc.id, email: adminEmail.toLowerCase(), role: adminRole }]);
      }
      setAdminSuccess(true); setAdminEmail(''); setTimeout(() => setAdminSuccess(false), 3000);
    } catch (error) { alert("Error saving admin role."); } finally { setSavingAdmin(false); }
  };

  const deleteAdminRole = async (docId) => {
    if (!window.confirm("Remove this admin's access?")) return;
    try {
      await deleteDoc(doc(db, "roles", docId));
      setRolesList(prev => prev.filter(r => r.docId !== docId));
    } catch (error) { alert("Error removing admin."); }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault(); setSavingSettings(true); setSettingsSuccess(false);
    try {
      await setDoc(doc(db, "settings", "contact"), siteSettings);
      setSettingsSuccess(true); setTimeout(() => setSettingsSuccess(false), 3000);
    } catch (error) { alert("Error saving settings."); } finally { setSavingSettings(false); }
  };

  const deleteItem = async (collectionName, docId, setter) => {
    if (!window.confirm("Are you sure you want to delete this? This cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, collectionName, docId));
      setter(prev => prev.filter(item => item.docId !== docId));
    } catch (error) { alert(`Error deleting from ${collectionName}.`); }
  };

  const updateComplaintStatus = async (docId, newStatus) => {
    setUpdatingId(docId);
    try {
      await updateDoc(doc(db, "complaints", docId), { status: newStatus });
      setComplaints(prev => prev.map(c => c.docId === docId ? { ...c, status: newStatus } : c));
    } catch (error) { alert("Error updating."); } finally { setUpdatingId(null); }
  };

  const verifyTicket = async (docId) => {
    setUpdatingId(docId);
    try {
      await updateDoc(doc(db, "tickets", docId), { status: 'Verified' });
      setTickets(prev => prev.map(t => t.docId === docId ? { ...t, status: 'Verified' } : t));
    } catch (error) { alert("Error verifying ticket."); } finally { setUpdatingId(null); }
  };

  const handlePublishNews = async (e) => {
    e.preventDefault(); setPublishingNews(true); setNewsSuccess(false);
    try {
      let imageUrl = newsImage ? await uploadToImgBB(newsImage) : (editingNewsId ? newsList.find(n => n.docId === editingNewsId)?.imageUrl || "" : "");
      const newsData = { title: newsTitle, category: newsCategory, excerpt: newsExcerpt, body: newsBody, ...(imageUrl && { imageUrl }) };
      if (editingNewsId) {
        await updateDoc(doc(db, "news", editingNewsId), newsData);
        setNewsList(prev => prev.map(n => n.docId === editingNewsId ? { ...n, ...newsData } : n));
      } else {
        await addDoc(collection(db, "news"), { ...newsData, date: new Date().toISOString() });
      }
      setNewsSuccess(true); setNewsTitle(''); setNewsCategory('Update'); setNewsExcerpt(''); setNewsBody(''); setNewsImage(null); setEditingNewsId(null); e.target.reset();
      setTimeout(() => setNewsSuccess(false), 3000);
    } catch (error) { alert("Error saving news."); } finally { setPublishingNews(false); }
  };

  const handlePublishEvent = async (e) => {
    e.preventDefault(); setPublishingEvent(true); setEventSuccess(false);
    try {
      let imageUrl = eventImage ? await uploadToImgBB(eventImage) : (editingEventId ? eventsList.find(ev => ev.docId === editingEventId)?.imageUrl || "" : "");
      const eventData = { title: eventTitle, date: eventDate, location: eventLocation, description: eventDesc, price: eventPrice, bankName, accountNumber, accountName, ...(imageUrl && { imageUrl }) };
      if (editingEventId) {
        await updateDoc(doc(db, "events", editingEventId), eventData);
        setEventsList(prev => prev.map(ev => ev.docId === editingEventId ? { ...ev, ...eventData } : ev));
      } else {
        await addDoc(collection(db, "events"), { ...eventData, createdAt: new Date().toISOString() });
      }
      setEventSuccess(true); setEventTitle(''); setEventDate(''); setEventLocation(''); setEventDesc(''); setEventPrice('Free'); setBankName(''); setAccountNumber(''); setAccountName(''); setEventImage(null); setEditingEventId(null); e.target.reset();
      setTimeout(() => setEventSuccess(false), 3000);
    } catch (error) { alert("Error saving event."); } finally { setPublishingEvent(false); }
  };

  const handleAddExecutive = async (e) => {
    e.preventDefault(); setPublishingExec(true); setExecSuccess(false);
    try {
      let imageUrl = execImage ? await uploadToImgBB(execImage) : (editingExecId ? execsList.find(ex => ex.docId === editingExecId)?.photo : "");
      
      // Format WhatsApp: strip non-numbers, and ensure it starts with 234 if it starts with 0
      let formattedWhatsApp = execWhatsapp.replace(/\D/g, '');
      if (formattedWhatsApp.startsWith('0')) {
        formattedWhatsApp = '234' + formattedWhatsApp.substring(1);
      }

      const execData = { 
        name: execName, position: execPosition, arm: execArm, level: execLevel, 
        department: execDept, whatsapp: formattedWhatsApp, email: execEmail,
        displayOrder: Number(execDisplayOrder), instagram: execInstagram, linkedin: execLinkedin, tiktok: execTiktok,
        ...(imageUrl && { photo: imageUrl })
      };

      if (editingExecId) {
        await updateDoc(doc(db, "executives", editingExecId), execData);
        setExecsList(prev => prev.map(ex => ex.docId === editingExecId ? { ...ex, ...execData } : ex));
      } else {
        await addDoc(collection(db, "executives"), { ...execData, isCurrent: true, tenure: "2025/2026" });
      }

      setExecSuccess(true); 
      setExecName(''); setExecPosition(''); setExecArm('Student Executive Council'); setExecLevel(''); setExecDept(''); setExecWhatsapp(''); setExecEmail('');
      setExecDisplayOrder(1); setExecInstagram(''); setExecLinkedin(''); setExecTiktok(''); setExecImage(null); setEditingExecId(null); e.target.reset();
      setTimeout(() => setExecSuccess(false), 3000);
    } catch (error) { alert("Error saving executive."); } finally { setPublishingExec(false); }
  };

  const handlePublishProject = async (e) => {
    e.preventDefault(); setPublishingProj(true); setProjSuccess(false);
    try {
      let img1Url = projImage1 ? await uploadToImgBB(projImage1) : (editingProjectId ? projectsList.find(p => p.docId === editingProjectId)?.image1 : "");
      let img2Url = projImage2 ? await uploadToImgBB(projImage2) : (editingProjectId ? projectsList.find(p => p.docId === editingProjectId)?.image2 : "");
      const projData = { title: projTitle, description: projDesc, status: projStatus, progress: projStatus === 'Ongoing' ? Number(projProgress) : 100, image1: img1Url, image2: img2Url };
      
      if (editingProjectId) {
        await updateDoc(doc(db, "projects", editingProjectId), projData);
        setProjectsList(prev => prev.map(p => p.docId === editingProjectId ? { ...p, ...projData } : p));
      } else {
        await addDoc(collection(db, "projects"), { ...projData, date: new Date().toISOString() });
      }
      setProjSuccess(true); setProjTitle(''); setProjDesc(''); setProjStatus('Ongoing'); setProjProgress(0); setProjImage1(null); setProjImage2(null); setEditingProjectId(null); e.target.reset();
      setTimeout(() => setProjSuccess(false), 3000);
    } catch (error) { alert("Error saving project."); } finally { setPublishingProj(false); }
  };

  const handleAddPartner = async (e) => {
    e.preventDefault(); setPublishingPartner(true); setPartnerSuccess(false);
    try {
      let logoUrl = partnerLogo ? await uploadToImgBB(partnerLogo) : (editingPartnerId ? partnersList.find(p => p.docId === editingPartnerId)?.logo : "");
      const partnerData = { name: partnerName, link: partnerLink, tier: partnerTier, logo: logoUrl };
      if (editingPartnerId) {
        await updateDoc(doc(db, "partners", editingPartnerId), partnerData);
        setPartnersList(prev => prev.map(p => p.docId === editingPartnerId ? { ...p, ...partnerData } : p));
      } else {
        await addDoc(collection(db, "partners"), { ...partnerData, date: new Date().toISOString() });
      }
      setPartnerSuccess(true); setPartnerName(''); setPartnerLink(''); setPartnerTier('Bronze'); setPartnerLogo(null); setEditingPartnerId(null); e.target.reset();
      setTimeout(() => setPartnerSuccess(false), 3000);
    } catch (error) { alert("Error saving partner."); } finally { setPublishingPartner(false); }
  };

  const handleArchiveTenure = async () => {
    if (!window.confirm("Are you sure? This will archive ALL current executives.")) return;
    setArchiving(true);
    try {
      const q = query(collection(db, "executives"), where("isCurrent", "==", true));
      const snapshot = await getDocs(q);
      await Promise.all(snapshot.docs.map(d => updateDoc(doc(db, "executives", d.id), { isCurrent: false })));
      alert("Tenure Archived Successfully!");
    } catch (error) { alert("Error archiving tenure."); } finally { setArchiving(false); }
  };

  if (loading) return <div className="min-h-[60vh] flex justify-center items-center"><Loader2 className="animate-spin text-fupre-navy" size={48} /></div>;

  const isPresidentOrAdmin = userRole === 'President' || userRole === 'Executive Admin';
  const canManageNews = userRole === 'Information Director' || isPresidentOrAdmin;
  const canManageEvents = userRole === 'Social Director' || isPresidentOrAdmin;
  const canManageComplaints = userRole === 'Welfare Director' || isPresidentOrAdmin;
  const canManageExecutives = userRole === 'Information Director' || isPresidentOrAdmin;
  const canManageProjects = userRole === 'Information Director' || isPresidentOrAdmin;
  const canManagePartners = userRole === 'Information Director' || isPresidentOrAdmin;

  if (userRole === 'Pending Approval') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
          <Shield size={64} className="mx-auto text-yellow-500 mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Pending</h1>
          <p className="text-gray-600 mb-6">Your email ({auth.currentUser?.email}) is not assigned to any role yet. Please contact the SUG President to assign your dashboard access.</p>
          <button onClick={handleLogout} className="bg-fupre-navy text-white px-6 py-2 rounded-lg font-bold">Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-10">
      <PageHeader title={`${userRole} Dashboard`} subtitle={`Logged in as: ${auth.currentUser?.email}`} icon={Shield} />
      
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        <div className="flex justify-end mb-4">
          <button onClick={handleLogout} className="bg-red-600 text-white shadow-lg flex items-center gap-2 font-semibold hover:bg-red-700 px-4 py-2 rounded-lg transition"><LogOut size={18} /> Logout</button>
        </div>

        {isPresidentOrAdmin && (
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-fupre-navy mb-4 flex items-center gap-2"><Settings className="text-fupre-gold" /> Global Site Settings</h2>
              {settingsSuccess && <div className="bg-green-500 text-white p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Settings updated!</div>}
              <form onSubmit={handleSaveSettings} className="space-y-4">
                <input value={siteSettings.phone} onChange={e => setSiteSettings({...siteSettings, phone: e.target.value})} placeholder="Phone Number" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <input value={siteSettings.email} onChange={e => setSiteSettings({...siteSettings, email: e.target.value})} placeholder="Email Address" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <input value={siteSettings.whatsapp} onChange={e => setSiteSettings({...siteSettings, whatsapp: e.target.value})} placeholder="WhatsApp Link" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <input value={siteSettings.address} onChange={e => setSiteSettings({...siteSettings, address: e.target.value})} placeholder="Address" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <button type="submit" disabled={savingSettings} className="w-full bg-fupre-navy text-white py-2 rounded-lg font-bold hover:bg-fupre-light transition">{savingSettings ? "Saving..." : "Update Contact Info"}</button>
              </form>
            </div>

            <div className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 p-6 md:p-8 text-white">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Users className="text-fupre-gold" /> Manage Admin Roles</h2>
              <p className="text-xs text-gray-400 mb-4">Assign a role to an email. You MUST create their password in the Firebase Console first.</p>
              {adminSuccess && <div className="bg-green-500 text-white p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Role saved!</div>}
              <form onSubmit={handleSaveAdminRole} className="flex flex-col sm:flex-row gap-2 mb-6">
                <input required type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} placeholder="executive@gmail.com" className="flex-1 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none text-sm" />
                <select value={adminRole} onChange={e => setAdminRole(e.target.value)} className="bg-white text-gray-900 rounded-lg px-3 py-2 outline-none text-sm">
                  <option value="President">President</option><option value="Information Director">Info Director</option><option value="Welfare Director">Welfare Director</option><option value="Social Director">Social Director</option><option value="Executive Admin">Executive Admin</option>
                </select>
                <button type="submit" disabled={savingAdmin} className="bg-fupre-gold text-fupre-navy px-4 py-2 rounded-lg font-bold hover:bg-yellow-500 transition text-sm">{savingAdmin ? "..." : "Assign"}</button>
              </form>
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                {rolesList.map(r => (
                  <div key={r.docId} className="flex justify-between items-center bg-white/10 p-2 rounded-lg border border-white/10">
                    <div><p className="text-sm font-semibold">{r.email}</p><p className="text-xs text-fupre-gold">{r.role}</p></div>
                    <button onClick={() => deleteAdminRole(r.docId)} className="p-1.5 text-red-400 hover:text-red-300 bg-black/20 rounded"><Trash2 size={14}/></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-12">
          {canManageNews && (
            <div className="bg-fupre-navy text-white rounded-xl p-6 shadow-lg h-fit">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Newspaper className="text-fupre-gold" /> {editingNewsId ? "Edit News" : "Publish News"}</h2>
              {newsSuccess && <div className="bg-green-500 p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Saved!</div>}
              <form onSubmit={handlePublishNews} className="space-y-4">
                <input required value={newsTitle} onChange={e => setNewsTitle(e.target.value)} placeholder="News Title" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <select value={newsCategory} onChange={e => setNewsCategory(e.target.value)} className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none">
                  <option value="Update">Update</option><option value="Academic">Academic</option><option value="Welfare">Welfare</option><option value="Urgent">Urgent</option>
                </select>
                <input required value={newsExcerpt} onChange={e => setNewsExcerpt(e.target.value)} placeholder="Short Excerpt" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <textarea required rows={3} value={newsBody} onChange={e => setNewsBody(e.target.value)} placeholder="Full news article..." className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none resize-none" />
                <div className="bg-white/10 p-3 rounded-lg border border-white/20">
                  <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-fupre-gold"><ImageIcon size={16} /> Attach Image {editingNewsId && "(Optional)"}</label>
                  <input type="file" accept="image/*" onChange={e => setNewsImage(e.target.files[0])} className="w-full text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-fupre-gold file:text-fupre-navy cursor-pointer" />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={publishingNews} className="flex-1 bg-fupre-gold text-fupre-navy px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 transition">{publishingNews ? "Saving..." : (editingNewsId ? "Update" : "Publish")}</button>
                  {editingNewsId && <button type="button" onClick={() => { setEditingNewsId(null); setNewsTitle(''); setNewsExcerpt(''); setNewsBody(''); setNewsImage(null); }} className="bg-gray-600 px-4 rounded-lg font-bold hover:bg-gray-700">Cancel</button>}
                </div>
              </form>
            </div>
          )}

          {canManageEvents && (
            <div className="bg-fupre-blue text-white rounded-xl p-6 shadow-lg h-fit">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><CalendarDays className="text-fupre-gold" /> {editingEventId ? "Edit Event" : "Create Event"}</h2>
              {eventSuccess && <div className="bg-green-500 p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Saved!</div>}
              <form onSubmit={handlePublishEvent} className="space-y-4">
                <input required value={eventTitle} onChange={e => setEventTitle(e.target.value)} placeholder="Event Title" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                  <input required value={eventLocation} onChange={e => setEventLocation(e.target.value)} placeholder="Location" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                </div>
                <textarea required rows={2} value={eventDesc} onChange={e => setEventDesc(e.target.value)} placeholder="Description..." className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none resize-none" />
                <input required value={eventPrice} onChange={e => setEventPrice(e.target.value)} placeholder="Price (e.g., Free)" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <div className="bg-white/10 p-3 rounded-lg border border-white/20 space-y-2">
                  <p className="text-sm font-semibold text-fupre-gold">Payment Details</p>
                  <input value={bankName} onChange={e => setBankName(e.target.value)} placeholder="Bank Name" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                  <input value={accountNumber} onChange={e => setAccountNumber(e.target.value)} placeholder="Account Number" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                  <input value={accountName} onChange={e => setAccountName(e.target.value)} placeholder="Account Name" className="w-full bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                </div>
                <div className="bg-white/10 p-3 rounded-lg border border-white/20">
                  <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-fupre-gold"><ImageIcon size={16} /> Flyer {editingEventId && "(Optional)"}</label>
                  <input type="file" accept="image/*" onChange={e => setEventImage(e.target.files[0])} className="w-full text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-fupre-gold file:text-fupre-navy cursor-pointer" />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={publishingEvent} className="flex-1 bg-fupre-gold text-fupre-navy px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 transition">{publishingEvent ? "Saving..." : (editingEventId ? "Update" : "Create")}</button>
                  {editingEventId && <button type="button" onClick={() => { setEditingEventId(null); setEventTitle(''); setEventDate(''); setEventLocation(''); setEventDesc(''); setEventPrice('Free'); }} className="bg-gray-600 px-4 rounded-lg font-bold hover:bg-gray-700">Cancel</button>}
                </div>
              </form>
            </div>
          )}

          {canManageExecutives && (
            <div className="bg-gray-800 text-white rounded-xl p-6 shadow-lg h-fit">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><UserPlus className="text-fupre-gold" /> {editingExecId ? "Edit Executive" : "Add Executive"}</h2>
                <button onClick={handleArchiveTenure} disabled={archiving} className="bg-red-600 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-red-700 transition flex items-center gap-2">{archiving ? <Loader2 className="animate-spin" size={14} /> : <><Archive size={14} /> Archive Tenure</>}</button>
              </div>
              {execSuccess && <div className="bg-green-500 p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Saved!</div>}
              <form onSubmit={handleAddExecutive} className="grid grid-cols-2 gap-3 text-sm">
                <input required value={execName} onChange={e => setExecName(e.target.value)} placeholder="Full Name" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input required value={execPosition} onChange={e => setExecPosition(e.target.value)} placeholder="Position (e.g., President)" className="bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input required type="number" min="1" value={execDisplayOrder} onChange={e => setExecDisplayOrder(e.target.value)} placeholder="Display Order" className="bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <select value={execArm} onChange={e => setExecArm(e.target.value)} className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none">
                  <option value="Student Executive Council">Student Executive Council</option>
                  <option value="Students Senate House">Students Senate House</option>
                  <option value="Students Judiciary Council">Students Judiciary Council</option>
                </select>
                <input value={execLevel} onChange={e => setExecLevel(e.target.value)} placeholder="Level (400L)" className="bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input value={execDept} onChange={e => setExecDept(e.target.value)} placeholder="Department" className="bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input required value={execWhatsapp} onChange={e => setExecWhatsapp(e.target.value)} placeholder="WhatsApp (080...)" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input type="email" value={execEmail} onChange={e => setExecEmail(e.target.value)} placeholder="Email (Optional)" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input value={execInstagram} onChange={e => setExecInstagram(e.target.value)} placeholder="Instagram Link (Optional)" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input value={execLinkedin} onChange={e => setExecLinkedin(e.target.value)} placeholder="LinkedIn Link (Optional)" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <input value={execTiktok} onChange={e => setExecTiktok(e.target.value)} placeholder="TikTok Link (Optional)" className="col-span-2 bg-white text-gray-900 rounded-lg px-3 py-2 outline-none" />
                <div className="col-span-2 bg-white/10 p-2 rounded-lg border border-white/20">
                  <label className="text-xs font-semibold text-fupre-gold mb-1 block">Photo {editingExecId && "(Optional)"}</label>
                  <input type="file" accept="image/*" onChange={e => setExecImage(e.target.files[0])} className="w-full text-xs text-gray-200 file:py-1 file:px-2 file:rounded file:border-0 file:bg-fupre-gold file:text-fupre-navy cursor-pointer" />
                </div>
                <div className="col-span-2 flex gap-2">
                  <button type="submit" disabled={publishingExec} className="flex-1 bg-fupre-gold text-fupre-navy py-2 rounded-lg font-bold hover:bg-yellow-500 transition">{publishingExec ? "Saving..." : (editingExecId ? "Update" : "Add")}</button>
                  {editingExecId && <button type="button" onClick={() => { setEditingExecId(null); setExecName(''); setExecPosition(''); setExecArm('Student Executive Council'); setExecLevel(''); setExecDept(''); setExecWhatsapp(''); setExecEmail(''); setExecDisplayOrder(1); setExecInstagram(''); setExecLinkedin(''); setExecTiktok(''); }} className="bg-gray-600 text-white px-4 rounded-lg font-bold hover:bg-gray-700">Cancel</button>}
                </div>
              </form>
            </div>
          )}

          {canManageProjects && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg h-fit">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-fupre-navy"><FolderKanban className="text-fupre-gold" /> {editingProjectId ? "Edit Project" : "Add Project"}</h2>
              {projSuccess && <div className="bg-green-500 text-white p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Saved!</div>}
              <form onSubmit={handlePublishProject} className="space-y-4">
                <input required value={projTitle} onChange={e => setProjTitle(e.target.value)} placeholder="Project Title" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <textarea required rows={3} value={projDesc} onChange={e => setProjDesc(e.target.value)} placeholder="Description..." className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy resize-none" />
                <div className="grid grid-cols-2 gap-4">
                  <select value={projStatus} onChange={e => setProjStatus(e.target.value)} className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy bg-white">
                    <option value="Ongoing">Ongoing</option><option value="Completed">Completed</option>
                  </select>
                  {projStatus === 'Ongoing' && <input type="number" min="0" max="100" required value={projProgress} onChange={e => setProjProgress(e.target.value)} placeholder="Progress %" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />}
                </div>
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded-lg border">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-1 block">Img 1 {editingProjectId && "(Optional)"}</label>
                    <input type="file" accept="image/*" onChange={e => setProjImage1(e.target.files[0])} className="w-full text-xs file:py-1 file:px-2 file:rounded file:border-0 file:bg-fupre-navy file:text-white cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 mb-1 block">Img 2 {editingProjectId && "(Optional)"}</label>
                    <input type="file" accept="image/*" onChange={e => setProjImage2(e.target.files[0])} className="w-full text-xs file:py-1 file:px-2 file:rounded file:border-0 file:bg-fupre-navy file:text-white cursor-pointer" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={publishingProj} className="flex-1 bg-fupre-navy text-white py-2 rounded-lg font-bold hover:bg-fupre-light transition">{publishingProj ? "Saving..." : (editingProjectId ? "Update Project" : "Publish Project")}</button>
                  {editingProjectId && <button type="button" onClick={() => { setEditingProjectId(null); setProjTitle(''); setProjDesc(''); setProjStatus('Ongoing'); setProjProgress(0); }} className="bg-gray-200 text-gray-700 px-4 rounded-lg font-bold hover:bg-gray-300">Cancel</button>}
                </div>
              </form>
            </div>
          )}

          {canManagePartners && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg h-fit">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-fupre-navy"><Handshake className="text-fupre-gold" /> {editingPartnerId ? "Edit Partner" : "Add Partner"}</h2>
              {partnerSuccess && <div className="bg-green-500 text-white p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><CheckCircle2 size={16} /> Saved!</div>}
              <form onSubmit={handleAddPartner} className="space-y-4">
                <input required value={partnerName} onChange={e => setPartnerName(e.target.value)} placeholder="Company Name" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <input required value={partnerLink} onChange={e => setPartnerLink(e.target.value)} placeholder="Link (https://...)" className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy" />
                <select value={partnerTier} onChange={e => setPartnerTier(e.target.value)} className="w-full border rounded-lg px-3 py-2 outline-none focus:border-fupre-navy bg-white">
                  <option value="Bronze">Bronze</option><option value="Silver">Silver</option><option value="Gold">Gold</option>
                </select>
                <div className="bg-gray-50 p-3 rounded-lg border">
                  <label className="text-xs font-semibold text-gray-700 mb-1 block">Logo {editingPartnerId && "(Optional)"}</label>
                  <input type="file" accept="image/*" onChange={e => setPartnerLogo(e.target.files[0])} className="w-full text-sm file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:bg-fupre-navy file:text-white cursor-pointer" />
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={publishingPartner} className="flex-1 bg-fupre-navy text-white py-2 rounded-lg font-bold hover:bg-fupre-light transition">{publishingPartner ? "Saving..." : (editingPartnerId ? "Update Partner" : "Add Partner")}</button>
                  {editingPartnerId && <button type="button" onClick={() => { setEditingPartnerId(null); setPartnerName(''); setPartnerLink(''); setPartnerTier('Bronze'); }} className="bg-gray-200 text-gray-700 px-4 rounded-lg font-bold hover:bg-gray-300">Cancel</button>}
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="border-t border-gray-300 pt-10">
          <h2 className="text-2xl font-bold text-fupre-navy mb-6">Manage Uploaded Content</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {canManageNews && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Manage News ({newsList.length})</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {newsList.length === 0 ? <p className="text-sm text-gray-500">No news published yet.</p> : newsList.map(n => (
                    <div key={n.docId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
                      <div className="overflow-hidden pr-4"><p className="font-bold text-sm text-gray-800 truncate">{n.title}</p><p className="text-xs text-gray-500">{new Date(n.date).toLocaleDateString()}</p></div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setEditingNewsId(n.docId); setNewsTitle(n.title); setNewsCategory(n.category); setNewsExcerpt(n.excerpt); setNewsBody(n.body); window.scrollTo(0,0); }} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100"><Edit size={16} /></button>
                        <button onClick={() => deleteItem("news", n.docId, setNewsList)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {canManageEvents && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Manage Events ({eventsList.length})</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {eventsList.length === 0 ? <p className="text-sm text-gray-500">No events created yet.</p> : eventsList.map(e => (
                    <div key={e.docId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
                      <div className="overflow-hidden pr-4"><p className="font-bold text-sm text-gray-800 truncate">{e.title}</p><p className="text-xs text-gray-500">{new Date(e.date).toLocaleDateString()}</p></div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setEditingEventId(e.docId); setEventTitle(e.title); setEventDate(e.date); setEventLocation(e.location); setEventDesc(e.description); setEventPrice(e.price); setBankName(e.bankName||''); setAccountNumber(e.accountNumber||''); setAccountName(e.accountName||''); window.scrollTo(0,0); }} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100"><Edit size={16} /></button>
                        <button onClick={() => deleteItem("events", e.docId, setEventsList)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {canManageProjects && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Manage Projects ({projectsList.length})</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {projectsList.length === 0 ? <p className="text-sm text-gray-500">No projects created yet.</p> : projectsList.map(p => (
                    <div key={p.docId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
                      <div className="overflow-hidden pr-4"><p className="font-bold text-sm text-gray-800 truncate">{p.title}</p><p className="text-xs text-gray-500">{p.status}</p></div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setEditingProjectId(p.docId); setProjTitle(p.title); setProjDesc(p.description); setProjStatus(p.status); setProjProgress(p.progress); window.scrollTo(0,0); }} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100"><Edit size={16} /></button>
                        <button onClick={() => deleteItem("projects", p.docId, setProjectsList)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {canManagePartners && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Manage Partners ({partnersList.length})</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {partnersList.length === 0 ? <p className="text-sm text-gray-500">No partners added yet.</p> : partnersList.map(p => (
                    <div key={p.docId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
                      <div className="overflow-hidden pr-4"><p className="font-bold text-sm text-gray-800 truncate">{p.name}</p><p className="text-xs text-gray-500">{p.tier} Partner</p></div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setEditingPartnerId(p.docId); setPartnerName(p.name); setPartnerLink(p.link); setPartnerTier(p.tier); window.scrollTo(0,0); }} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100"><Edit size={16} /></button>
                        <button onClick={() => deleteItem("partners", p.docId, setPartnersList)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {canManageExecutives && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Manage Executives ({execsList.length})</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {execsList.map(ex => (
                    <div key={ex.docId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
                      <div className="overflow-hidden pr-4"><p className="font-bold text-sm text-gray-800 truncate">#{ex.displayOrder || 99} - {ex.name}</p><p className="text-xs text-gray-500">{ex.position}</p></div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { 
                          setEditingExecId(ex.docId); setExecName(ex.name); setExecPosition(ex.position); setExecArm(ex.arm); setExecLevel(ex.level||''); setExecDept(ex.department||''); setExecWhatsapp(ex.whatsapp||''); setExecEmail(ex.email||''); setExecDisplayOrder(ex.displayOrder||1); setExecInstagram(ex.instagram||''); setExecLinkedin(ex.linkedin||''); setExecTiktok(ex.tiktok||''); window.scrollTo(0,0); 
                        }} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100"><Edit size={16} /></button>
                        <button onClick={() => deleteItem("executives", ex.docId, setExecsList)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {canManageEvents && (
          <>
            <div className="mb-6 flex items-center gap-2 border-t pt-8 mt-10"><Ticket className="text-fupre-navy" /><h2 className="text-xl font-bold text-gray-800">Ticket Bookings</h2></div>
            {tickets.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-xl shadow-sm border mb-10"><p className="text-gray-500">No tickets booked yet.</p></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {tickets.map(t => (
                  <div key={t.docId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div><p className="font-bold text-fupre-navy">{t.ticketCode}</p><p className="text-sm font-semibold text-gray-700">{t.studentName}</p><p className="text-xs text-gray-500">{t.phone} • {t.eventTitle}</p></div>
                    <div className="flex sm:flex-col gap-2 items-center sm:items-end w-full sm:w-auto justify-between">
                      {t.status === 'Verified' ? (
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"><CheckCircle2 size={14}/> Verified</span>
                      ) : (
                        <button onClick={() => verifyTicket(t.docId)} disabled={updatingId === t.docId} className="bg-fupre-navy text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-fupre-light transition w-full sm:w-auto">Verify</button>
                      )}
                      <button onClick={() => deleteItem("tickets", t.docId, setTickets)} className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition"><Trash2 size={12} /> Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {canManageComplaints && (
          <>
            <div className="mb-6 flex items-center gap-2 border-t pt-8 mt-10"><MessageSquare className="text-fupre-navy" /><h2 className="text-xl font-bold text-gray-800">Student Complaints</h2></div>
            {complaints.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-xl shadow-sm border"><p className="text-gray-500">There are no complaints at the moment.</p></div>
            ) : (
              <div className="grid gap-4">
                {complaints.map(c => (
                  <div key={c.docId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2"><span className="font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-bold">{c.id}</span><span className="text-xs font-semibold bg-fupre-navy/10 text-fupre-navy px-2 py-0.5 rounded-full">{c.category}</span></div>
                      <h3 className="font-bold text-gray-800 text-lg">{c.title}</h3><p className="text-gray-600 text-sm mt-1">{c.message}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border min-w-full md:min-w-[200px] w-full md:w-auto">
                      <select value={c.status} onChange={(e) => updateComplaintStatus(c.docId, e.target.value)} disabled={updatingId === c.docId} className={`w-full p-2 rounded-lg font-semibold outline-none border-2 cursor-pointer ${c.status === 'Resolved' ? 'border-green-500 bg-green-50 text-green-700' : c.status === 'In Progress' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-yellow-500 bg-yellow-50 text-yellow-700'}`}>
                        <option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}