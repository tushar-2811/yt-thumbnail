import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { defaultLocale } from '@/i18n';
import { buildLocalizedAlternates } from '@/lib/seo';

const disclaimerAlternates = buildLocalizedAlternates(defaultLocale, '/disclaimer');

export const metadata: Metadata = {
  title: "Disclaimer - YouTube Thumbnail Downloader",
  description: "Important disclaimer regarding the use of YouTube Thumbnail Downloader. Understand copyright implications, fair use, and your responsibilities when downloading YouTube thumbnails.",
  alternates: {
    canonical: disclaimerAlternates.canonical,
    languages: disclaimerAlternates.languages,
  },
  openGraph: {
    title: "Disclaimer - YouTube Thumbnail Downloader",
    description: "Important legal disclaimer for using our YouTube thumbnail download service.",
    url: disclaimerAlternates.canonical,
    type: "website",
  },
};

export default function Disclaimer() {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      <Navbar />
      
      <main className="w-full">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Disclaimer
            </h1>
            <p className="text-lg text-neutral-500">
              Last Updated: January 2, 2026
            </p>
          </header>

          <div className="prose prose-slate max-w-none">
            {/* Important Notice Banner */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-xl mb-10">
              <h2 className="text-xl font-bold text-yellow-800 mb-2">⚠️ Important Notice</h2>
              <p className="text-yellow-700">
                YouTube Thumbnail Downloader is an independent tool and is <strong>NOT affiliated with, endorsed by, or sponsored by YouTube, Google, or any of their subsidiaries</strong>. YouTube™ is a registered trademark of Google LLC.
              </p>
            </div>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">General Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The information and services provided by our <strong>YouTube thumbnail downloader</strong> website are for general informational and personal use purposes only. While we strive to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>The completeness, accuracy, reliability, suitability, or availability of the Service</li>
                <li>The information, products, services, or related graphics contained on the website</li>
                <li>The quality or availability of thumbnails from any video</li>
                <li>The continuous, uninterrupted, or secure access to our Service</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Copyright and Intellectual Property Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Critical Information:</strong> All YouTube video thumbnails are the intellectual property of their respective creators, uploaders, or YouTube/Google. Our <strong>YouTube thumbnail grabber</strong> tool:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li>Does <strong>NOT</strong> host, store, or cache any thumbnails on our servers</li>
                <li>Simply provides direct links to publicly available thumbnail images from YouTube&apos;s CDN</li>
                <li>Does <strong>NOT</strong> claim ownership of any downloaded content</li>
                <li>Does <strong>NOT</strong> modify or alter any thumbnail images</li>
              </ul>

              <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-red-800 mb-2">Your Responsibility</h3>
                <p className="text-red-700">
                  <strong>You are solely responsible</strong> for ensuring that your use of downloaded thumbnails complies with applicable copyright laws, YouTube&apos;s Terms of Service, and the rights of the original content creators. Unauthorized use of copyrighted material may result in legal consequences.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Fair Use Guidelines</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our <strong>YouTube thumbnail download</strong> tool is intended for uses that may qualify as &quot;fair use&quot; under copyright law, including:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li><strong>Personal Use:</strong> Saving thumbnails for personal reference or offline viewing</li>
                <li><strong>Educational Purposes:</strong> Using thumbnails for academic research, presentations, or teaching</li>
                <li><strong>Commentary and Criticism:</strong> Using thumbnails for reviews, commentary, or critique (with proper attribution)</li>
                <li><strong>Archival:</strong> Preserving thumbnails from your own videos or for historical purposes</li>
                <li><strong>Inspiration:</strong> Studying design techniques for creating your own original thumbnails</li>
              </ul>

              <p className="text-slate-600 leading-relaxed">
                <strong>Not Fair Use:</strong> Using someone else&apos;s thumbnail as your own, creating misleading content, or commercial exploitation without permission does NOT constitute fair use.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">No Affiliation Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                YouTube Thumbnail Downloader:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Is an <strong>independent third-party tool</strong></li>
                <li>Is <strong>NOT</strong> affiliated with YouTube, Google, Alphabet Inc., or any related companies</li>
                <li>Is <strong>NOT</strong> endorsed or sponsored by YouTube or Google</li>
                <li>Does <strong>NOT</strong> have any official partnership with video platforms</li>
                <li>Is <strong>NOT</strong> responsible for any changes to YouTube&apos;s services or API</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                To the fullest extent permitted by law:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>We shall not be liable for any loss or damage arising from your use of this Service</li>
                <li>We are not responsible for any copyright infringement claims resulting from your use of downloaded thumbnails</li>
                <li>We are not liable for any third-party claims, actions, or damages</li>
                <li>We are not responsible for any loss of data, revenue, or profits</li>
                <li>We are not liable for any service interruptions or technical failures</li>
              </ul>
              <p className="text-slate-600 leading-relaxed">
                Your use of our <strong>HD thumbnail downloader</strong> is entirely at your own risk.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">External Links Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed">
                Our website may contain links to external websites that are not provided or maintained by us. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites. The inclusion of any link does not imply endorsement by us of the site.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Advertising Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed">
                Our website displays third-party advertisements to support the free operation of our <strong>YouTube thumbnail saver</strong> service. These advertisements are served by third-party ad networks (such as Google AdSense). We are not responsible for the content, accuracy, or opinions expressed in any advertisements. Any products or services advertised are not necessarily endorsed by us.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Availability Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed">
                We do not guarantee that our <strong>YouTube thumbnail extractor</strong> service will be:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Available at all times or any specific time</li>
                <li>Uninterrupted, timely, secure, or error-free</li>
                <li>Compatible with all videos or platforms</li>
                <li>Free from viruses or other harmful components</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to This Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to modify this Disclaimer at any time. Changes will be effective immediately upon posting to this page. We encourage you to review this Disclaimer periodically.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about this Disclaimer, please contact us:
              </p>
              <div className="bg-slate-50 p-6 rounded-xl mt-4 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Email:</strong> <a href="mailto:tusharrawat74@gmail.com" className="text-red-600 hover:underline">tusharrawat74@gmail.com</a>
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Acknowledgment</h2>
              <p className="text-slate-600 leading-relaxed">
                By using our <strong>YouTube thumbnail download online free</strong> service, you acknowledge that you have read, understood, and agree to be bound by this Disclaimer.
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
