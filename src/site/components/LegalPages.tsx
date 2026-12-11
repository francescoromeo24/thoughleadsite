// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
import React from 'react';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicyPage({ navigateToPage, pageLink }: { navigateToPage: (page: string) => void; pageLink: (page: string) => any }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <a
          {...pageLink('home')}
          className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium mb-10"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </a>

        <h1 className="text-4xl font-bold tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-gray-500 mb-10">Last Updated: July 22, 2026</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            Welcome to <strong>Mobile Workforce</strong> ("the Website"). Your privacy is important to us. This Privacy Policy explains what personal information we collect, why we collect it, how we use it, and the rights you have regarding your personal data.
          </p>
          <p>By using this Website, you acknowledge that you have read and understood this Privacy Policy.</p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Data Controller</h2>
            <p>The data controller responsible for processing personal data on this Website is:</p>
            <p className="mt-3">
              <strong>Alan Gulino</strong><br />
              Email: <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Information We Collect</h2>
            <p>We only collect personal information that you voluntarily provide.</p>
            <p className="mt-3">Currently, this includes:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li><strong>Email address</strong> when you subscribe to our newsletter.</li>
            </ul>
            <p className="mt-3">We do not require user accounts or registrations to access the Website.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Purpose of Processing</h2>
            <p>Your email address is collected solely for the purpose of:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Sending newsletters and updates;</li>
              <li>Informing you about new articles, publications, and Website content;</li>
              <li>Communicating relevant information related to Mobile Workforce.</li>
            </ul>
            <p className="mt-3">Your personal information will never be sold or rented to third parties.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Legal Basis for Processing</h2>
            <p>
              If you are located in the European Economic Area (EEA), we process your personal information on the basis of your <strong>consent</strong> under Article 6(1)(a) of the General Data Protection Regulation (GDPR).
            </p>
            <p className="mt-3">You may withdraw your consent at any time by unsubscribing from the newsletter or contacting us directly.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies</h2>
            <p>This Website uses only <strong>essential cookies</strong> that are necessary for the proper operation and security of the Website.</p>
            <p className="mt-3">We do <strong>not</strong> use:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Analytics cookies;</li>
              <li>Advertising cookies;</li>
              <li>Profiling cookies;</li>
              <li>Third-party tracking cookies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Data Retention</h2>
            <p>Your email address will be retained only for as long as you remain subscribed to our newsletter or until you request its deletion.</p>
            <p className="mt-3">If you unsubscribe, your information will be deleted within a reasonable period unless we are required by law to retain it.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Sharing of Personal Information</h2>
            <p>We do not sell, trade, or rent your personal information.</p>
            <p className="mt-3">
              Personal data may only be shared with trusted service providers that help us deliver the newsletter or operate the Website, where necessary. Any such providers are required to process your information securely and only on our behalf.
            </p>
            <p className="mt-3">We may also disclose information if required to comply with applicable law or legal obligations.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">International Visitors</h2>
            <p>Mobile Workforce is accessible worldwide.</p>
            <p className="mt-3">
              If you access the Website from outside Denmark, please note that your information may be processed in accordance with Danish and European Union data protection laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Request access to your personal information;</li>
              <li>Request correction of inaccurate information;</li>
              <li>Request deletion of your personal information;</li>
              <li>Withdraw your consent at any time;</li>
              <li>Restrict or object to processing;</li>
              <li>Request a copy of your personal data where applicable.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact:{' '}
              <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Data Security</h2>
            <p>
              Reasonable technical and organizational measures are implemented to protect personal information against unauthorized access, disclosure, alteration, or destruction.
            </p>
            <p className="mt-3">However, no method of electronic transmission or storage is completely secure, and absolute security cannot be guaranteed.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time to reflect legal, technical, or operational changes.</p>
            <p className="mt-3">Any revisions will be published on this page together with an updated "Last Updated" date.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>If you have any questions regarding this Privacy Policy or the processing of your personal data, please contact:</p>
            <p className="mt-3">
              <strong>Alan Gulino</strong><br />
              Email: <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function CookiePolicyPage({ navigateToPage, pageLink }: { navigateToPage: (page: string) => void; pageLink: (page: string) => any }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <a
          {...pageLink('home')}
          className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium mb-10"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </a>

        <h1 className="text-4xl font-bold tracking-tight mb-2">Cookie Policy</h1>
        <p className="text-gray-500 mb-10">Last Updated: July 22, 2026</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            This Cookie Policy explains how <strong>Mobile Workforce</strong> ("the Website") uses cookies and similar technologies.
          </p>
          <p>By continuing to use the Website, you acknowledge the use of cookies as described in this Policy.</p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit a website. They help websites function properly and improve the user experience by remembering certain settings or preferences.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies We Use</h2>
            <p>Mobile Workforce uses <strong>essential cookies only</strong>.</p>
            <p className="mt-3">
              These cookies are strictly necessary for the operation, security, and functionality of the Website. They do not collect information for advertising or marketing purposes and cannot be disabled through the Website.
            </p>
            <p className="mt-3">Examples of essential cookies may include those required to:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Maintain basic Website functionality;</li>
              <li>Protect against security threats;</li>
              <li>Remember technical preferences necessary for the Website to operate correctly.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies We Do Not Use</h2>
            <p>Mobile Workforce does <strong>not</strong> use:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Analytics cookies;</li>
              <li>Advertising cookies;</li>
              <li>Marketing cookies;</li>
              <li>Profiling cookies;</li>
              <li>Third-party tracking cookies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Managing Cookies</h2>
            <p>Most web browsers allow you to manage or disable cookies through their settings.</p>
            <p className="mt-3">
              Please note that disabling essential cookies may affect the functionality of the Website and prevent certain features from operating correctly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Changes to This Cookie Policy</h2>
            <p>This Cookie Policy may be updated from time to time to reflect legal, technical, or operational changes.</p>
            <p className="mt-3">Any updates will be published on this page together with the revised "Last Updated" date.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>If you have any questions regarding this Cookie Policy, please contact:</p>
            <p className="mt-3">
              <strong>Alan Gulino</strong><br />
              Email: <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage({ navigateToPage, pageLink }: { navigateToPage: (page: string) => void; pageLink: (page: string) => any }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <a
          {...pageLink('home')}
          className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium mb-10"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </a>

        <h1 className="text-4xl font-bold tracking-tight mb-2">Terms of Use</h1>
        <p className="text-gray-500 mb-10">Last Updated: July 22, 2026</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            Welcome to <strong>Mobile Workforce</strong> ("the Website"). These Terms of Use ("Terms") govern your access to and use of the Website. By accessing or using the Website, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please discontinue your use of the Website.
          </p>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Website Owner</h2>
            <p>Mobile Workforce is owned and operated by:</p>
            <p className="mt-3">
              <strong>Alan Gulino</strong><br />
              Email: <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Purpose of the Website</h2>
            <p>
              Mobile Workforce is a thought leadership platform that provides articles, insights, opinions, and educational content related to SAP Enterprise Asset Management (SAP EAM), maintenance operations, artificial intelligence, digital transformation, and related technologies.
            </p>
            <p className="mt-3">The content is intended solely for informational and educational purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Informational Disclaimer</h2>
            <p>The information published on this Website is provided in good faith and is intended for general informational purposes only.</p>
            <p className="mt-3">
              Nothing contained on this Website constitutes professional consulting, legal, financial, technical, or business advice. You should exercise your own judgment and seek appropriate professional advice before making decisions based on the information presented.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Intellectual Property</h2>
            <p>
              Unless otherwise stated, all content available on this Website — including articles, text, graphics, logos, branding, images, design elements, and other original materials — is the intellectual property of Alan Gulino and is protected by applicable copyright and intellectual property laws.
            </p>
            <p className="mt-3"><strong>All Rights Reserved.</strong></p>
            <p className="mt-3">
              No content may be copied, reproduced, distributed, modified, published, transmitted, displayed, or otherwise used for commercial purposes without the prior written permission of the copyright owner.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Acceptable Use</h2>
            <p>By using this Website, you agree not to:</p>
            <ul className="mt-2 ml-5 list-disc space-y-1">
              <li>Use the Website for any unlawful purpose;</li>
              <li>Attempt to gain unauthorized access to the Website, servers, or systems;</li>
              <li>Upload or transmit malware, viruses, or other harmful software;</li>
              <li>Interfere with or disrupt the operation or security of the Website;</li>
              <li>Copy, scrape, or misuse Website content in violation of these Terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Privacy and Cookies</h2>
            <p>Your privacy is important to us.</p>
            <p className="mt-3">
              The collection and processing of personal information, including information provided when subscribing to our newsletter, is governed by our Privacy Policy.
            </p>
            <p className="mt-3">This Website uses only essential cookies necessary for its operation.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Newsletter</h2>
            <p>Users may voluntarily subscribe to receive newsletters and updates from Mobile Workforce.</p>
            <p className="mt-3">
              Subscription is optional, and users may unsubscribe at any time by using the unsubscribe link included in each newsletter or by contacting us directly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">External Links</h2>
            <p>This Website may contain links to third-party websites for your convenience or reference.</p>
            <p className="mt-3">
              Mobile Workforce does not control or endorse the content, services, or privacy practices of third-party websites and accepts no responsibility for them.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Disclaimer of Warranties</h2>
            <p>The Website and all content are provided on an "as is" and "as available" basis.</p>
            <p className="mt-3">
              While every reasonable effort is made to ensure that the information is accurate and up to date, no warranty or representation is made regarding the completeness, reliability, accuracy, or availability of the Website or its content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, Alan Gulino shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from or related to the use of, or inability to use, this Website or its content.
            </p>
            <p className="mt-3">Your use of the Website is entirely at your own risk.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Changes to the Website</h2>
            <p>
              Mobile Workforce reserves the right to modify, suspend, or discontinue any part of the Website or its content at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Changes to These Terms</h2>
            <p>These Terms of Use may be updated from time to time.</p>
            <p className="mt-3">
              Any modifications become effective immediately upon publication on this page. Continued use of the Website constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Governing Law</h2>
            <p>
              These Terms of Use shall be governed by and construed in accordance with the laws of <strong>Denmark</strong>.
            </p>
            <p className="mt-3">
              Any disputes arising from or relating to these Terms or the use of the Website shall be subject to the exclusive jurisdiction of the competent courts of Denmark, unless otherwise required by mandatory applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>If you have any questions regarding these Terms of Use, please contact:</p>
            <p className="mt-3">
              <strong>Alan Gulino</strong><br />
              Email: <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">agulino@2bm.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
