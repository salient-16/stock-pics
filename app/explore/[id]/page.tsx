"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { use } from "react";
import { Heart, Bookmark, Share2, Download, ArrowLeft, Check, CreditCard, Shield, RefreshCw, Star, Zap, Award, Lock } from "lucide-react";

export default function ImagePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [photo, setPhoto] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;

  useEffect(() => {
    console.log("🖼️ Loading photo:", id);
    
    async function fetchPhoto() {
      try {
        const response = await fetch(`/api/photos/${id}`);
        if (!response.ok) throw new Error("Photo not found");
        const data = await response.json();
        console.log("✅ Found photo:", data);
        setPhoto(data);
        setLiked((data.likesCount || 0) > 0);
        setSaved((data.saves || 0) > 0);
      } catch (error) {
        console.log("❌ Photo not found, redirecting...");
        router.push("/explore");
      } finally {
        setLoading(false);
      }
    }
    
    fetchPhoto();
  }, [id, router]);

  const handleBuy = async () => {
    if (!photo) return;
    
    try {
      setBuying(true);
      console.log("🛒 Starting checkout for photo:", photo.id);
      
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photoId: photo.id,
          price: photo.price || 199,
          title: photo.title || `Photo ${photo.id}`,
        }),
      });
      
      const data = await response.json();
      console.log("Checkout response:", data);
      
      if (!response.ok) throw new Error(data.error || 'Checkout failed');
      if (data.url) {
        console.log("Redirecting to Stripe checkout:", data.url);
        window.location.href = data.url;
      } else throw new Error('No checkout URL returned');
    } catch (error: any) {
      console.error('❌ Error during checkout:', error);
      alert(`Checkout failed: ${error.message}`);
      setBuying(false);
    }
  };

  const handleLike = async () => {
    if (!photo) return;
    try {
      await fetch(`/api/photos/${id}/like`, { method: 'POST' });
      setLiked(!liked);
      setPhoto((prev: any) => ({
        ...prev,
        likesCount: liked ? (prev.likesCount - 1) : (prev.likesCount + 1)
      }));
    } catch (error) {
      console.error('Failed to like:', error);
    }
  };

  const handleSave = async () => {
    if (!photo) return;
    try {
      await fetch(`/api/photos/${id}/save`, { method: 'POST' });
      setSaved(!saved);
      setPhoto((prev: any) => ({
        ...prev,
        saves: saved ? (prev.saves - 1) : (prev.saves + 1)
      }));
    } catch (error) {
      console.error('Failed to save:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-8 w-48 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-[600px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl"></div>
              <div className="space-y-8">
                <div className="h-16 bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl"></div>
                <div className="h-64 bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl"></div>
                <div className="h-20 bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!photo) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white p-4 md:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 p-6 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl border border-gray-800/50 shadow-2xl">
          <button 
            onClick={() => router.push("/explore")}
            className="flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 group px-5 py-3 rounded-xl bg-gray-900/50 hover:bg-gray-800/70 border border-gray-700/50 hover:border-gray-600/50 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Gallery</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700/50">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500/30" />
              <span className="text-sm font-medium">Premium Photo</span>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={handleLike}
                className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                  liked 
                    ? 'bg-gradient-to-br from-red-900/40 to-red-800/20 border border-red-700/50 shadow-lg shadow-red-900/20' 
                    : 'bg-gray-900/50 border border-gray-700/50 hover:bg-gray-800/70'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-400 animate-pulse' : 'text-gray-400'}`} />
              </button>
              
              <button 
                onClick={handleSave}
                className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                  saved 
                    ? 'bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-700/50 shadow-lg shadow-blue-900/20' 
                    : 'bg-gray-900/50 border border-gray-700/50 hover:bg-gray-800/70'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${saved ? 'fill-blue-500 text-blue-400' : 'text-gray-400'}`} />
              </button>
              
              <button className="p-3 rounded-xl bg-gray-900/50 border border-gray-700/50 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-110">
                <Share2 className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left Column - Image */}
          <div className="space-y-8">
            {/* Image Container */}
            <div className="relative rounded-3xl overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-blue-500/10 z-10"></div>
              <div className="relative h-[600px]">
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              
              {/* Glassmorphism Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Premium Badge */}
              <div className="absolute top-6 left-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-600/90 to-amber-600/90 backdrop-blur-sm rounded-full shadow-lg">
                  <Award className="w-4 h-4" />
                  <span className="text-sm font-bold">PREMIUM</span>
                </div>
              </div>
              
              {/* Download Preview */}
              <div className="absolute bottom-6 right-6">
                <button className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-xl border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">Preview</span>
                </button>
              </div>
            </div>
            
            {/* Photo Details Card */}
            <div className="p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-700/50 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                Photo Details
              </h2>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Title</p>
                    <p className="font-semibold text-lg">{photo.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Photographer</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                        <span className="font-bold text-white">{photo.user?.name?.[0] || 'P'}</span>
                      </div>
                      <p className="font-semibold">{photo.user?.name || "Professional"}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Upload Date</p>
                    <p className="font-semibold">
                      {new Date(photo.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Quality</p>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500/30" />
                        ))}
                      </div>
                      <span className="text-sm font-medium">4K Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Purchase */}
          <div className="space-y-8">
            {/* Premium Pricing Card */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl"></div>
              
              <div className="relative p-8 border border-gray-700/50 backdrop-blur-sm">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-900/30 to-teal-900/30 backdrop-blur-sm rounded-full mb-6 border border-emerald-700/30">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-300">Secure Transaction</span>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-gray-400 text-sm mb-2">ONE TIME PAYMENT</p>
                    <div className="flex items-baseline justify-center gap-3">
                      <span className="text-7xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        ${photo.price}
                      </span>
                      <span className="text-2xl text-gray-400">USD</span>
                    </div>
                    <p className="text-gray-400 mt-3">Lifetime license • No subscription</p>
                  </div>
                </div>
                
                {/* Benefits Grid */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold mb-6 text-center">Premium Features</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: "🖼️", text: "Ultra HD 4K", desc: "Maximum resolution" },
                      { icon: "🏢", text: "Commercial Use", desc: "Full rights included" },
                      { icon: "⚡", text: "Instant Access", desc: "Download immediately" },
                      { icon: "🛡️", text: "30-Day Guarantee", desc: "Risk-free purchase" },
                    ].map((feature, index) => (
                      <div key={index} className="p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-gray-700/50">
                        <div className="text-2xl mb-2">{feature.icon}</div>
                        <p className="font-semibold">{feature.text}</p>
                        <p className="text-sm text-gray-400">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* CTA Button */}
                <button
                  onClick={handleBuy}
                  disabled={buying}
                  className="w-full group relative overflow-hidden rounded-2xl transition-all duration-500 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {/* Button Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 opacity-100 group-hover:opacity-90 transition-opacity"></div>
                  
                  {/* Animated shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  {/* Button Content */}
                  <div className="relative py-6 px-8 flex items-center justify-center gap-4">
                    {buying ? (
                      <>
                        <RefreshCw className="w-6 h-6 animate-spin" />
                        <span className="text-xl font-bold">Processing Payment...</span>
                      </>
                    ) : (
                      <>
                        <div className="text-2xl">✨</div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">Get This Photo</div>
                          <div className="text-lg opacity-90">One-time payment of ${photo.price}</div>
                        </div>
                        <div className="text-2xl">🚀</div>
                      </>
                    )}
                  </div>
                </button>
                
                {/* Trust Indicators */}
                <div className="mt-8 pt-8 border-t border-gray-700/50">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    {[
                      { icon: "🔒", title: "256-bit SSL", desc: "Bank-level security" },
                      { icon: "💳", title: "Stripe", desc: "PCI compliant" },
                      { icon: "⭐", title: "5-Star", desc: "Rated by users" },
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="text-3xl">{item.icon}</div>
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* License & Support Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* License Card */}
              <div className="p-6 bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-900/50 to-blue-800/30 rounded-lg">
                    <Shield className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="font-bold text-lg">License Details</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  {[
                    "Unlimited commercial projects",
                    "No attribution required",
                    "Worldwide usage rights",
                    "Lifetime validity",
                    "Modification allowed"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Support Card */}
              <div className="p-6 bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-purple-900/50 to-purple-800/30 rounded-lg">
                    <CreditCard className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-lg">Need Help?</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium text-gray-200 mb-1">Payment issues?</p>
                    <p className="text-gray-400">Contact: payments@stockpics.com</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-200 mb-1">License questions?</p>
                    <p className="text-gray-400">Email: legal@stockpics.com</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-200 mb-1">24/7 Support</p>
                    <p className="text-gray-400">Live chat available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}