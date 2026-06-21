import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, Loader2, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import SEO from "@/lib/SEO";

interface Newsletter {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  readMoreLink?: string;
  createdAt: Date;
}

export default function Newsletters() {
  const navigate = useNavigate();
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);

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
          } as Newsletter;
        });
        
        // Sort locally to avoid needing a Firestore composite index
        data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setNewsletters(data);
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

  return (
    <>
      <SEO 
        title="Premium Healthcare News" 
        description="Exclusive healthcare news and updates for MediPackages users." 
      />
      <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col h-[100dvh]">
        {/* Header */}
        <div className="absolute top-0 inset-x-0 z-50 p-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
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

        {/* Content */}
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        ) : newsletters.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-white/50">
            No news available right now.
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto snap-y snap-mandatory hide-scrollbar">
            {newsletters.map((item, idx) => (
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
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90"></div>
                </div>

                {/* Text Content */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10 p-6 md:p-12 lg:p-20 max-w-4xl"
                >
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xs font-bold mb-4">
                    {item.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                    {item.title}
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 font-medium mb-8 leading-relaxed max-w-2xl line-clamp-4">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    {item.readMoreLink && (
                      <a 
                        href={item.readMoreLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-transform active:scale-95"
                      >
                        Read Full Article <ArrowRight size={20} />
                      </a>
                    )}
                    <button
                      onClick={() => handleShare(item)}
                      className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-white/20 transition-colors active:scale-95"
                      aria-label="Share article"
                    >
                      <Share2 size={24} />
                    </button>
                  </div>
                </motion.div>
              </div>
            ))}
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
