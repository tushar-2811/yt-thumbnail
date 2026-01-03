import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { defaultLocale } from '@/i18n';
import { buildLocalizedAlternates } from '@/lib/seo';

const termsAlternates = buildLocalizedAlternates(defaultLocale, '/terms-of-service');

export const metadata: Metadata = {
  title: "Terms of Service - YouTube Thumbnail Downloader",
  description: "Read our terms of service to understand the rules and guidelines for using YouTube Thumbnail Downloader. Learn about acceptable use, intellectual property, and user responsibilities.",
  alternates: {
    canonical: termsAlternates.canonical,
    languages: termsAlternates.languages,
  },
  openGraph: {
    title: "Terms of Service - YouTube Thumbnail Downloader",
    description: "Terms and conditions for using our free YouTube thumbnail download tool.",
    url: termsAlternates.canonical,
    type: "website",
  },
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      <Navbar />
      
      <main className="w-full">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-neutral-500">
              Last Updated: January 2, 2026
            </p>
          </header>

          <div className="prose prose-slate max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Agreement to Terms</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Welcome to YouTube Thumbnail Downloader. These Terms of Service (&quot;Terms&quot;) govern your use of our website and the <strong>free YouTube thumbnail downloader</strong> service (collectively, the &quot;Service&quot;).
              </p>
              <p className="text-slate-600 leading-relaxed">
                By accessing or using our <strong>YouTube thumbnail grabber</strong> tool, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the Service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Description of Service</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                YouTube Thumbnail Downloader provides a free online tool that allows users to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Download YouTube video thumbnails in various resolutions (4K, HD, SD)</li>
                <li>Extract thumbnails from YouTube Shorts and regular videos</li>
                <li>Save <strong>high-quality YouTube thumbnails</strong> for personal use</li>
                <li>Download Vimeo video thumbnails</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Acceptable Use Policy</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                When using our <strong>YouTube thumbnail extractor</strong>, you agree to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
                <li>Use the Service only for lawful purposes</li>
                <li>Respect intellectual property rights of content creators</li>
                <li>Not use downloaded thumbnails to mislead, deceive, or impersonate others</li>
                <li>Not use the Service for any commercial purpose that infringes copyrights</li>
                <li>Not attempt to bypass, circumvent, or disable any security features</li>
                <li>Not use automated systems or bots to access the Service</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">Prohibited Uses</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                You may NOT use our <strong>thumbnail download</strong> service to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Create counterfeit or misleading content</li>
                <li>Infringe upon or violate the rights of others</li>
                <li>Distribute spam or harmful content</li>
                <li>Engage in any activity that disrupts the Service</li>
                <li>Collect or harvest user data without consent</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Intellectual Property Rights</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Important Notice:</strong> YouTube video thumbnails are the intellectual property of their respective creators or YouTube/Google. Our <strong>YouTube thumbnail saver</strong> tool is designed for:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>Personal, non-commercial use</li>
                <li>Educational and research purposes</li>
                <li>Archival purposes for content you own</li>
                <li>Reference and inspiration (with proper attribution)</li>
              </ul>
              <p className="text-slate-600 leading-relaxed">
                <strong>We do not claim ownership</strong> of any thumbnails downloaded through our service. Users are solely responsible for ensuring their use of downloaded thumbnails complies with applicable copyright laws and YouTube&apos;s Terms of Service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Copyright and DMCA</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We respect the intellectual property rights of others. If you believe that any content accessible through our Service infringes your copyright, you may submit a DMCA takedown notice by contacting us with:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Identification of the copyrighted work claimed to be infringed</li>
                <li>Identification of the material that is claimed to be infringing</li>
                <li>Your contact information (name, address, email, phone number)</li>
                <li>A statement that you have a good faith belief that use of the material is not authorized</li>
                <li>A statement that the information is accurate and you are authorized to act on behalf of the copyright owner</li>
                <li>Your physical or electronic signature</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Disclaimer of Warranties</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our <strong>YouTube thumbnail download online</strong> service is provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; without warranties of any kind, either express or implied, including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>Implied warranties of merchantability</li>
                <li>Fitness for a particular purpose</li>
                <li>Non-infringement</li>
                <li>Uninterrupted or error-free service</li>
                <li>Accuracy of results or information</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
              <p className="text-slate-600 leading-relaxed">
                In no event shall YouTube Thumbnail Downloader, its operators, affiliates, or partners be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                <li>Your use or inability to use the Service</li>
                <li>Any unauthorized access to or use of our servers</li>
                <li>Any interruption or cessation of transmission to or from our Service</li>
                <li>Any bugs, viruses, or other harmful code transmitted through our Service</li>
                <li>Any errors or omissions in any content</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Indemnification</h2>
              <p className="text-slate-600 leading-relaxed">
                You agree to defend, indemnify, and hold harmless YouTube Thumbnail Downloader, its operators, and affiliates from and against any claims, damages, obligations, losses, liabilities, costs, or expenses arising from:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                <li>Your use of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights, including intellectual property rights</li>
                <li>Any content you submit or download through the Service</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Links and Services</h2>
              <p className="text-slate-600 leading-relaxed">
                Our Service may contain links to third-party websites or services that are not owned or controlled by us. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You acknowledge and agree that we shall not be responsible for any damage or loss caused by or in connection with the use of any such content, goods, or services.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Modifications</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to modify, suspend, or discontinue the Service (or any part thereof) at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuation of the Service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to update or modify these Terms at any time without prior notice. Your continued use of the Service after any changes indicates your acceptance of the new Terms. We encourage you to review these Terms periodically.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Governing Law</h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which the Service operates, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Severability</h2>
              <p className="text-slate-600 leading-relaxed">
                If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law, and the remaining provisions will continue in full force and effect.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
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
