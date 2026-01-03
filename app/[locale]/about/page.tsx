import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CheckCircle, Zap, Shield, Globe, Users, Heart } from "lucide-react";
import { locales, defaultLocale, type Locale } from '@/i18n';
import { buildLocalizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const activeLocale = locales.includes(rawLocale as Locale) ? (rawLocale as Locale) : defaultLocale;
  const { canonical, languages } = buildLocalizedAlternates(activeLocale, '/about');

  return {
    title: "About Us - YouTube Thumbnail Downloader | Free HD & 4K Tool",
    description: "Learn about YouTube Thumbnail Downloader - the fastest and most reliable free tool to download YouTube video thumbnails in 4K, HD quality. Trusted by millions of users worldwide.",
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: "About YouTube Thumbnail Downloader - Free HD & 4K Download Tool",
      description: "Discover why millions trust our free YouTube thumbnail downloader for high-quality thumbnail extraction.",
      url: canonical,
      type: "website",
    },
  };
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  
  const stats = [
    { number: "10M+", label: "Thumbnails Downloaded" },
    { number: "500K+", label: "Monthly Users" },
    { number: "4.9/5", label: "User Rating" },
    { number: "100%", label: "Free Forever" },
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Our YouTube thumbnail extractor processes your request in milliseconds, delivering instant results."
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "No data stored on our servers. Your privacy is our priority. 100% secure thumbnail downloads."
    },
    {
      icon: Globe,
      title: "Works Everywhere",
      description: "Use our thumbnail downloader on any device - iPhone, Android, Mac, Windows, tablets, and more."
    },
    {
      icon: Users,
      title: "Built for Creators",
      description: "Designed by content creators who understand the need for quick, reliable thumbnail access."
    },
  ];

  return (
    <div className="min-h-screen font-sans text-slate-900">
      <Navbar />
      
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-linear-to-b from-slate-50 to-white py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              About YouTube Thumbnail Downloader
            </h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              The <strong>fastest and most reliable free tool</strong> to download YouTube video thumbnails in 4K, Full HD, and SD quality. Trusted by content creators, marketers, and millions of users worldwide.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black text-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl md:text-5xl font-extrabold text-red-500 mb-2">{stat.number}</div>
                  <div className="text-slate-300 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-slate-600">
              <p className="mb-6">
                <strong>YouTube Thumbnail Downloader</strong> was born out of a simple need: content creators and marketers needed a fast, reliable, and free way to download high-quality YouTube thumbnails without complicated software or registration requirements.
              </p>
              <p className="mb-6">
                As digital content continues to grow exponentially, thumbnails have become crucial for video success. They&apos;re the first thing viewers see, and a compelling thumbnail can dramatically increase click-through rates. Our <strong>YouTube thumbnail grabber</strong> makes it easy to:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>Study successful thumbnail designs for inspiration</li>
                <li>Archive your own video thumbnails for portfolio purposes</li>
                <li>Analyze competitor strategies in your niche</li>
                <li>Create reaction content or video essays (with proper attribution)</li>
                <li>Save thumbnails for offline reference and research</li>
              </ul>
              <p>
                Today, our <strong>free YouTube thumbnail downloader</strong> serves over half a million users every month, processing millions of thumbnail downloads while maintaining lightning-fast speeds and 100% uptime.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">Why Choose Our Thumbnail Downloader?</h2>
            <p className="text-lg text-neutral-500 text-center mb-12 max-w-2xl mx-auto">
              We&apos;ve built the best <strong>YouTube thumbnail download</strong> tool with features that matter most to our users.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">What We Offer</h2>
            
            <div className="space-y-4">
              {[
                "Download YouTube thumbnails in 4K Ultra HD (1920x1080) resolution",
                "Extract HD quality thumbnails (640x480) for any video",
                "Support for YouTube Shorts thumbnail downloads",
                "Vimeo video thumbnail extraction",
                "Multiple resolution options (4K, HD, SD, Medium)",
                "No registration or signup required",
                "Unlimited free downloads - no daily limits",
                "Works on all browsers and devices",
                "Fast, secure, and privacy-focused",
                "Clean, ad-supported model to keep the service free"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
                  <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-red-600 to-red-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl leading-relaxed opacity-90">
              To provide the world&apos;s most reliable, fastest, and completely free <strong>YouTube thumbnail downloader</strong>. We believe in empowering content creators, marketers, and everyday users with the tools they need to succeed in the digital age.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to Download Thumbnails?</h2>
            <p className="text-lg text-neutral-600 mb-8">
              Try our <strong>free YouTube thumbnail grabber</strong> now and experience the fastest thumbnail downloads on the web.
            </p>
            <Link 
              href={`/${locale}`}
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-black/80 transition-colors"
            >
              Start Downloading - It&apos;s Free
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
