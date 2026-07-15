'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RevealOnScroll from '../components/RevealOnScroll';

interface EventPoster {
  id: string;
  src: string;
  title: string;
  date: string;
  isLocalOnly?: boolean;
}

export default function EventsClient() {
  const [posters, setPosters] = useState<EventPoster[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  
  // Form fields
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lightbox state
  const [activePosterIndex, setActivePosterIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  // Fetch posters and check admin status on mount
  useEffect(() => {
    fetchPosters();
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) {
        const data = await res.json();
        setIsAdmin(data.isAdmin);
      }
    } catch (err) {
      console.error('Failed to check admin status:', err);
    }
  };

  const fetchPosters = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/events');
      if (res.ok) {
        const data = await res.json();
        setPosters(data);
      } else {
        throw new Error('Failed to fetch from server');
      }
    } catch (err) {
      console.warn('API fetch failed, loading from localStorage:', err);
      // Fallback to localStorage
      const localPostersStr = localStorage.getItem('kalika_local_posters');
      if (localPostersStr) {
        try {
          setPosters(JSON.parse(localPostersStr));
        } catch {
          setPosters([]);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      if (res.ok) {
        setIsAdmin(true);
        setShowPasscodeModal(false);
        setPasscode('');
        setPasscodeError('');
      } else {
        const errData = await res.json();
        setPasscodeError(errData.error || 'Invalid admin passcode.');
      }
    } catch {
      setPasscodeError('An error occurred during verification.');
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (res.ok) {
        setIsAdmin(false);
      }
    } catch (err) {
      console.error('Failed to logout:', err);
      setIsAdmin(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileInputRef.current || !fileInputRef.current.files || fileInputRef.current.files.length === 0) {
      setUploadError('Please select a poster image file');
      return;
    }

    const file = fileInputRef.current.files[0];
    
    // Check size limit (10MB for local upload safety)
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File size is too large (max 10MB)');
      return;
    }

    setUploading(true);
    setUploadError('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('date', date);

    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setPosters(data);
        
        // Reset form
        setTitle('');
        setDate('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        const errData = await res.json();
        throw new Error(errData.error || 'Server upload failed');
      }
    } catch (err) {
      console.warn('Server upload failed, converting to local image and saving in localStorage:', err);
      // Fallback: Convert to Base64 and save in localStorage
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const newLocalPoster: EventPoster = {
          id: Date.now().toString(),
          src: base64String,
          title: title || file.name,
          date: date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          isLocalOnly: true
        };

        const updatedPosters = [newLocalPoster, ...posters];
        setPosters(updatedPosters);
        localStorage.setItem('kalika_local_posters', JSON.stringify(updatedPosters));
        
        // Reset form
        setTitle('');
        setDate('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      };
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, isLocalOnly?: boolean) => {
    if (!confirm('Are you sure you want to delete this poster?')) return;

    if (isLocalOnly) {
      const updatedPosters = posters.filter(p => p.id !== id);
      setPosters(updatedPosters);
      localStorage.setItem('kalika_local_posters', JSON.stringify(updatedPosters));
      return;
    }

    try {
      const res = await fetch(`/api/events?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        const data = await res.json();
        setPosters(data);
      } else {
        throw new Error('Server deletion failed');
      }
    } catch (err) {
      console.warn('Server delete failed, updating local state:', err);
      // Fallback for local storage clean up
      const updatedPosters = posters.filter(p => p.id !== id);
      setPosters(updatedPosters);
      localStorage.setItem('kalika_local_posters', JSON.stringify(updatedPosters));
    }
  };

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setActivePosterIndex(index);
    setZoomScale(1);
  };

  const closeLightbox = () => {
    setActivePosterIndex(null);
  };

  const nextPoster = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePosterIndex === null || posters.length === 0) return;
    setActivePosterIndex((activePosterIndex + 1) % posters.length);
    setZoomScale(1);
  };

  const prevPoster = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePosterIndex === null || posters.length === 0) return;
    setActivePosterIndex((activePosterIndex - 1 + posters.length) % posters.length);
    setZoomScale(1);
  };

  const zoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.25, 3));
  };

  const zoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.25, 0.75));
  };

  return (
    <main className="page-shell min-h-[100svh] bg-[#F8F4EC] text-[#17120B]">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-black text-white py-16 sm:py-24 relative overflow-hidden mesh-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <RevealOnScroll direction="up">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#E7C98A]">
              Latest News, Events & Announcements
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mt-3 tracking-tight">
              CAMPAIGNS & UPDATES
            </h1>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed font-light">
              Stay updated with our latest campaigns, upcoming events, and special scholarship announcements at Kalika.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Navigation Controls */}
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-[#17120B]/10">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif text-[#17120B] tracking-tight">
              Bulletin Board
            </h2>
          </div>
          <div>
            {isAdmin ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded border border-green-200">
                  Admin Logged In
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-xs border border-[#17120B]/20 hover:border-black rounded transition-all font-medium uppercase tracking-wider"
                >
                  Logout Admin
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowPasscodeModal(true)}
                className="animated-button px-5 py-2.5 bg-[#17120B] text-[#F8F4EC] hover:bg-black text-xs font-semibold uppercase tracking-wider rounded-lg"
              >
                Admin Panel
              </button>
            )}
          </div>
        </div>

        {/* Admin Upload Section */}
        {isAdmin && (
          <RevealOnScroll direction="scale" className="mb-12">
            <div className="bg-white border border-[#17120B]/10 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto shadow-sm">
              <h3 className="text-lg font-serif font-semibold mb-4 text-[#17120B]">
                Upload New Campaign Poster
              </h3>
              
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">
                    Poster Title / Heading
                  </label>
                  <input
                    type="text"
                    id="title"
                    required
                    placeholder="e.g. 100% Scholarship Admissions Open"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#F8F4EC]/50 border border-gray-200 rounded-lg px-3 py-2.5 focus:border-[#17120B] focus:outline-none transition-colors text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">
                      Event Date / Launch Date
                    </label>
                    <input
                      type="text"
                      id="date"
                      placeholder="e.g. June 25, 2026"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#F8F4EC]/50 border border-gray-200 rounded-lg px-3 py-2.5 focus:border-[#17120B] focus:outline-none transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="file" className="block text-xs uppercase tracking-wider text-gray-500 mb-1">
                      Select Image Poster
                    </label>
                    <input
                      type="file"
                      id="file"
                      ref={fileInputRef}
                      required
                      accept="image/*"
                      className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#17120B] file:text-white hover:file:bg-black cursor-pointer border border-gray-200 rounded-lg p-1.5 bg-[#F8F4EC]/35"
                    />
                  </div>
                </div>

                {uploadError && (
                  <p className="text-red-600 text-xs mt-1">{uploadError}</p>
                )}

                <button
                  type="submit"
                  disabled={uploading}
                  className={`w-full py-3 bg-[#17120B] text-white hover:bg-black transition-colors rounded-lg font-semibold text-sm uppercase tracking-wider ${
                    uploading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {uploading ? 'Uploading Poster...' : 'Upload & Publish Poster'}
                </button>
              </form>
            </div>
          </RevealOnScroll>
        )}

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#17120B]/10 border-t-[#17120B] rounded-full animate-spin"></div>
            <p className="text-sm text-gray-500 mt-4">Loading campaign posters...</p>
          </div>
        ) : posters.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-[#17120B]/20 rounded-3xl bg-[#FAF7F2] max-w-2xl mx-auto px-6">
            <svg
              className="mx-auto h-12 w-12 text-[#86663A]/60 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h3 className="text-xl font-serif text-[#17120B] mb-2">No active events or campaigns</h3>
            <p className="text-gray-500 text-sm max-w-sm mx-auto">
              Our bulletin board is empty right now. Check back soon for exciting campaigns, scholarship events, and updates!
            </p>
            {isAdmin && (
              <p className="text-[#86663A] text-xs font-semibold mt-4">
                Use the form above to upload your first campaign flyer!
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posters.map((poster, index) => (
              <RevealOnScroll key={poster.id} delayMs={index * 60} className="h-full">
                <div className="animated-card bg-white rounded-2xl overflow-hidden border border-[#17120B]/5 shadow-sm hover:shadow-md flex flex-col h-full group">
                  
                  {/* Poster Image Cover */}
                  <div
                    onClick={() => openLightbox(index)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50 cursor-pointer flex items-center justify-center"
                  >
                    <Image
                      src={poster.src}
                      alt={poster.title}
                      fill
                      sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="px-4 py-2 bg-white/95 text-black text-xs font-semibold rounded-lg shadow uppercase tracking-wider">
                        Zoom Poster
                      </span>
                    </div>
                    {poster.isLocalOnly && (
                      <span className="absolute top-3 left-3 bg-[#86663A] text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded shadow">
                        Local Save
                      </span>
                    )}
                  </div>

                  {/* Poster Details */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#86663A] font-semibold">
                        {poster.date}
                      </p>
                      <h4 className="mt-1.5 text-base font-serif font-medium leading-snug text-[#17120B]">
                        {poster.title}
                      </h4>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        onClick={() => openLightbox(index)}
                        className="text-xs font-semibold text-[#86663A] hover:text-[#17120B] transition-colors uppercase tracking-wider flex items-center gap-1"
                      >
                        View Full Screen →
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(poster.id, poster.isLocalOnly)}
                          className="p-2 text-red-500 hover:text-red-700 bg-red-50 rounded-full hover:bg-red-100 transition-colors"
                          title="Delete poster"
                          aria-label="Delete poster"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>

      {/* Passcode Prompt Modal */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl border border-gray-100 animate-page-enter">
            <h3 className="text-xl font-serif text-[#17120B] mb-4">
              Enter Admin Passcode
            </h3>
            
            <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              <input
                type="password"
                required
                placeholder="Enter password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-[#F8F4EC]/50 border border-gray-200 rounded-lg px-3 py-2.5 focus:border-[#17120B] focus:outline-none transition-colors text-sm"
                autoFocus
              />

              {passcodeError && (
                <p className="text-red-600 text-xs">{passcodeError}</p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasscodeModal(false);
                    setPasscodeError('');
                    setPasscode('');
                  }}
                  className="w-1/2 py-2.5 border border-[#17120B]/10 hover:border-black rounded-lg text-xs font-semibold text-gray-600 transition-colors uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-[#17120B] hover:bg-black text-white rounded-lg text-xs font-semibold transition-colors uppercase tracking-wider"
                >
                  Verify
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox / Zoom Modal Overlay */}
      {activePosterIndex !== null && posters[activePosterIndex] && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-all duration-300"
          onClick={closeLightbox}
        >
          {/* Controls Bar */}
          <div className="absolute top-4 right-4 flex items-center gap-3 z-50">
            <button
              onClick={zoomOut}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors flex items-center justify-center"
              title="Zoom Out"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
              </svg>
            </button>
            <button
              onClick={zoomIn}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors flex items-center justify-center"
              title="Zoom In"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
              </svg>
            </button>
            <button
              onClick={closeLightbox}
              className="p-3 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors flex items-center justify-center"
              title="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevPoster}
            className="absolute left-4 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-40 hidden sm:flex items-center justify-center"
            title="Previous Poster"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextPoster}
            className="absolute right-4 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-40 hidden sm:flex items-center justify-center"
            title="Next Poster"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Poster Zoom Wrapper */}
          <div
            className="relative w-full max-w-3xl aspect-[3/4] transition-transform duration-200 flex items-center justify-center"
            style={{ transform: `scale(${zoomScale})` }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={posters[activePosterIndex].src}
              alt={posters[activePosterIndex].title}
              fill
              sizes="(max-w-1024px) 100vw, 75vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-6 left-0 right-0 text-center text-white px-6 pointer-events-none">
            <h4 className="text-lg font-serif font-medium">{posters[activePosterIndex].title}</h4>
            <p className="text-xs text-gray-400 mt-1">{posters[activePosterIndex].date}</p>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
