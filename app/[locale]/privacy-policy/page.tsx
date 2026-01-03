import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { locales, defaultLocale, type Locale } from '@/i18n';
import { buildLocalizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const activeLocale = locales.includes(rawLocale as Locale) ? (rawLocale as Locale) : defaultLocale;
  const { canonical, languages } = buildLocalizedAlternates(activeLocale, '/privacy-policy');

  return {
    title: "Privacy Policy - YouTube Thumbnail Downloader",
    description: "Read our privacy policy to understand how YouTube Thumbnail Downloader collects, uses, and protects your personal information. We prioritize your privacy and data security.",
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: "Privacy Policy - YouTube Thumbnail Downloader",
      description: "Learn about our privacy practices and how we protect your data.",
      url: canonical,
      type: "website",
    },
  };
}

export default async function PrivacyPolicy() {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      <Navbar />
      
      <main className="w-full">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-neutral-500">
              Last Updated: January 2, 2026
            </p>
          </header>

          <div className="prose prose-slate max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Welcome to YouTube Thumbnail Downloader (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our <strong>free YouTube thumbnail downloader</strong> service.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By using our <strong>YouTube video thumbnail download</strong> tool, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Information You Provide</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                When you use our <strong>YouTube thumbnail grabber</strong>, you may provide us with:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li>YouTube video URLs that you paste into our tool</li>
                <li>Contact information if you reach out to us via email</li>
                <li>Feedback or comments you submit</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">Automatically Collected Information</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                When you access our <strong>HD thumbnail downloader</strong>, we may automatically collect:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Device information (browser type, operating system, device type)</li>
                <li>IP address and approximate geographic location</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website addresses</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>To provide and maintain our <strong>YouTube thumbnail extractor</strong> service</li>
                <li>To improve and optimize our website performance</li>
                <li>To analyze usage patterns and enhance user experience</li>
                <li>To respond to your inquiries and support requests</li>
                <li>To detect, prevent, and address technical issues</li>
                <li>To display relevant advertisements through third-party ad networks</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookies and Tracking Technologies</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our <strong>YouTube thumbnail saver</strong> website uses cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device that help us:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Deliver personalized advertisements</li>
                <li>Measure the effectiveness of our marketing campaigns</li>
              </ul>
              <p className="text-slate-600 leading-relaxed">
                You can control cookie settings through your browser preferences. However, disabling cookies may affect certain functionalities of our website.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Services</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We may use third-party services that collect, monitor, and analyze information to improve our service. These include:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
                <li><strong>Google AdSense:</strong> For displaying advertisements</li>
                <li><strong>Cloudflare:</strong> For website security and performance optimization</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mt-4">
                These third parties have their own privacy policies governing how they use your information.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Security</h2>
              <p className="text-slate-600 leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Depending on your location, you may have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Right to access and obtain a copy of your data</li>
                <li>Right to rectification of inaccurate information</li>
                <li>Right to erasure (&quot;right to be forgotten&quot;)</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
                <li>Right to opt-out of targeted advertising</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Children&apos;s Privacy</h2>
              <p className="text-slate-600 leading-relaxed">
                Our <strong>YouTube thumbnail download</strong> service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="bg-slate-50 p-6 rounded-xl mt-4 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Email:</strong> <a href="mailto:tusharrawat74@gmail.com" className="text-red-600 hover:underline">tusharrawat74@gmail.com</a>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
