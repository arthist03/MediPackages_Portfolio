import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, Loader2, Share2, Globe, MapPin, HeartPulse, Rocket, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import SEO from "@/lib/SEO";

interface Newsletter {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  readMoreLink?: string;
  createdAt: Date;
  category: string;
}

const categories = [
  { id: "indian", label: "Indian", icon: MapPin, color: "#FF9F0A", theme: "amber", gradient: "from-[#FF9F0A] to-[#FFD60A]" },
  { id: "global", label: "Global", icon: Globe, color: "#0A84FF", theme: "blue", gradient: "from-[#0A84FF] to-[#5AC8FA]" },
  { id: "tip", label: "Tips", icon: HeartPulse, color: "#30D158", theme: "green", gradient: "from-[#30D158] to-[#66DDA5]" },
  { id: "startup", label: "Startups", icon: Rocket, color: "#BF5AF2", theme: "purple", gradient: "from-[#BF5AF2] to-[#E0A3FF]" },
];

export default function Newsletters() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("indian");
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  useEffect(() => {
    async function fetchNewsletters() {
      if (!db) {
        setLoading(false);
        return;
      }
      try {
        const q = query(
          collection(db, "newsletters"),
          where("isActive", "==", true)
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => {
          const raw = doc.data();
          return {
            id: doc.id,
            title: raw.title,
            summary: raw.summary,
            imageUrl: raw.imageUrl,
            readMoreLink: raw.readMoreLink,
            createdAt: raw.createdAt?.toDate() || new Date(),
            category: raw.category || "indian",
          } as Newsletter;
        });
        
        // Sort locally to avoid needing a Firestore composite index
        data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const filteredData = data.filter(item => item.createdAt >= sevenDaysAgo);
        setNewsletters(filteredData);
      } catch (e) {
        console.error("Error fetching newsletters:", e);
      } finally {
        setLoading(false);
      }
    }
    fetchNewsletters();
  }, []);

  const handleShare = async (item: Newsletter) => {
    const shareData = {
      title: item.title,
      text: `Check out this healthcare news: ${item.title}`,
      url: item.readMoreLink || window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      alert("Link copied to clipboard!");
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentSlideIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const index = Math.round(container.scrollTop / container.clientHeight);
    if (index !== currentSlideIndex) {
      setCurrentSlideIndex(index);
    }
  };

  const filteredNewsletters = newsletters.filter(
    (item) => item.category === selectedCategory
  );

  const activeCat = categories.find((c) => c.id === selectedCategory) || categories[0];

  return (
    <>
      <SEO 
        title="Premium Healthcare News" 
        description="Exclusive healthcare news and updates for MediPackages users." 
      />
      <div className="fixed inset-0 z-50 bg-black flex flex-col h-[100dvh] overflow-hidden select-none">
        {/* Header */}
        <div className="absolute top-0 inset-x-0 z-50 p-4 flex items-center justify-between bg-gradient-to-b from-black/90 via-black/50 to-transparent">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="text-white font-bold tracking-widest uppercase text-xs drop-shadow-md">
            MedPack News
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Category Selector */}
        {!loading && newsletters.length > 0 && (
          <div className="absolute top-16 inset-x-0 z-50 px-4 flex justify-center">
            <div className="max-w-md w-full bg-black/60 backdrop-blur-xl border border-white/10 rounded-full p-1.5 flex items-center gap-1.5 overflow-x-auto hide-scrollbar">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border"
                    style={{
                      color: isSelected ? "#ffffff" : "rgba(255, 255, 255, 0.6)",
                      borderColor: isSelected ? `${cat.color}66` : "transparent",
                      backgroundColor: isSelected ? `${cat.color}2E` : "transparent",
                    }}
                  >
                    <Icon size={13} style={{ color: isSelected ? cat.color : "rgba(255, 255, 255, 0.6)" }} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        ) : filteredNewsletters.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-white/50 px-6 text-center">
            {selectedCategory === "tip"
              ? "No health tips available right now."
              : "No news available in this section today."}
          </div>
        ) : (
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <div 
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="w-full h-full overflow-y-auto snap-y snap-mandatory hide-scrollbar"
            >
              {filteredNewsletters.map((item, idx) => (
                <div 
                  key={item.id} 
                  className="w-full h-[100dvh] snap-start snap-always relative flex flex-col justify-end"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black/90"></div>
                  </div>

                  {/* Frosted Glass Content Card at the bottom */}
                  <div className="relative z-10 w-full max-w-2xl mx-auto px-4 pb-8 md:pb-12">
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ amount: 0.3 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="p-5 md:p-7 bg-black/65 backdrop-blur-xl rounded-[24px] shadow-2xl flex flex-col gap-3.5 relative overflow-hidden"
                      style={{
                        borderLeft: `4.5px solid ${activeCat.color}`,
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {/* Date & Category Badges */}
                      <div className="flex justify-between items-center">
                        <div className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-white/70 text-[11px] font-semibold tracking-wide">
                          {item.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div 
                          className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border"
                          style={{
                            color: activeCat.color,
                            borderColor: `${activeCat.color}4D`,
                            backgroundColor: `${activeCat.color}1F`,
                          }}
                        >
                          {activeCat.label}
                        </div>
                      </div>

                      {/* Title */}
                      <h1 className="text-xl md:text-2xl font-extrabold text-white leading-snug tracking-tight">
                        {item.title}
                      </h1>

                      {/* Summary */}
                      <p className="text-sm text-white/80 font-normal leading-relaxed max-w-2xl">
                        {item.summary}
                      </p>

                      {/* AI Disclaimer */}
                      <div className="flex items-center gap-2 p-2.5 bg-white/4 border border-white/5 rounded-xl text-white/60 text-[10.5px] font-normal leading-snug">
                        <Sparkles size={12} style={{ color: activeCat.color }} className="flex-shrink-0" />
                        <span>AI-summarized for speed. Cross-check with original sources.</span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3 mt-1.5">
                        {item.readMoreLink && (
                          <a 
                            href={item.readMoreLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r ${activeCat.gradient} text-black font-bold text-sm rounded-xl transition-all duration-300 hover:brightness-110 active:scale-[0.98] shadow-lg`}
                            style={{
                              boxShadow: `0 4px 12px ${activeCat.color}33`,
                            }}
                          >
                            Read Full Article <ArrowRight size={16} />
                          </a>
                        )}
                        <button
                          onClick={() => handleShare(item)}
                          className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all duration-200"
                          aria-label="Share article"
                        >
                          <Share2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Vertical page dots scroll indicator */}
            {filteredNewsletters.length > 1 && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1.5 p-1 bg-black/40 border border-white/5 rounded-xl">
                {filteredNewsletters.slice(0, 10).map((_, idx) => {
                  const isCurrent = currentSlideIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="w-1 transition-all duration-250 rounded-full"
                      style={{
                        height: isCurrent ? "14px" : "4px",
                        backgroundColor: isCurrent ? activeCat.color : "rgba(255, 255, 255, 0.3)",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
