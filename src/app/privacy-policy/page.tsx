"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Privacy Policy" subtitle="Your privacy is important to us" />
        
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <AnimatedSection>
              <div className="prose prose-gray max-w-none space-y-8">
                <div>
                  <p className="text-gray-500 text-sm">Last updated: January 1, 2026</p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h2>
                  <p className="text-gray-600 leading-relaxed">
                    When you book a room or use our services, we collect personal information including 
                    your name, email address, phone number, nationality, and payment information. We 
                    also collect browsing data through cookies to improve your experience on our website.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Your Information</h2>
                  <p className="text-gray-600 leading-relaxed">
                    We use your information to process reservations, communicate with you about your 
                    stay, improve our services, send promotional offers (with your consent), and ensure 
                    the security of our website and services.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">3. Data Protection</h2>
                  <p className="text-gray-600 leading-relaxed">
                    We implement appropriate security measures to protect your personal information 
                    against unauthorized access, alteration, disclosure, or destruction. All payment 
                    transactions are encrypted using SSL technology.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">4. Third-Party Sharing</h2>
                  <p className="text-gray-600 leading-relaxed">
                    We do not sell or rent your personal information to third parties. We may share 
                    your information with trusted service providers who assist in operating our hotel 
                    and website, under strict confidentiality agreements.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Our website uses cookies to enhance your browsing experience. You can choose to 
                    disable cookies through your browser settings, though this may affect website 
                    functionality.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights</h2>
                  <p className="text-gray-600 leading-relaxed">
                    You have the right to access, correct, or delete your personal information. To 
                    exercise these rights, please contact us at privacy@bayview.com. We will respond 
                    to your request within 30 days.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">7. Contact</h2>
                  <p className="text-gray-600 leading-relaxed">
                    For privacy-related inquiries, please contact our Data Protection Officer at 
                    privacy@bayview.com or call us at +880 1XXX-XXXXXX.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
