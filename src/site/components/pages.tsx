// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
const alanGulino = '/Alan_Gulino-cropped-1.png';
import React from 'react';
import { ArrowRight, Book, Search, Phone } from 'lucide-react';

// Articles Archive Page
export function ArticlesPage({ articles, ImageWithFallback, viewArticle }) {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 to-gray-50 py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">All Articles</h1>
          <p className="text-xl text-gray-600">
            Complete archive of insights on SAP EAM, AI operations, and industrial technology
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {articles.length === 0 ? (
          <p className="text-center text-gray-500 py-16">No articles found for this topic.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                onClick={() => viewArticle(article.id)}
                className="group cursor-pointer bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all hover:border-[#F82B65]"
              >
                <div className="relative overflow-hidden h-48 sm:h-56 bg-gray-100">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h4 className="text-xl font-bold tracking-tight mb-3 group-hover:text-[#F82B65] transition-colors leading-tight">
                    {article.title}
                  </h4>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>

                  <button className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium text-sm">
                    <span>Continue reading</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Topics Page
export function TopicsPage({ topics, articles, ImageWithFallback, navigateToPage, onCategorySelect = () => {} }) {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 to-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Topics & Coverage Areas
          </h1>
          <p className="text-xl text-gray-600">
            Explore insights organized by expertise area
          </p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <Icon size={40} className={`${topic.color}`} />
                  <h3 className="text-2xl font-bold">{topic.name}</h3>
                </div>

                <p className="text-gray-600 mb-6">
                  {index === 0 && "Comprehensive insights on SAP Enterprise Asset Management implementations and best practices."}
                  {index === 1 && "Exploring AI applications in manufacturing, warehouse, and frontline operations."}
                  {index === 2 && "Strategies for predictive maintenance, asset reliability, and operational excellence."}
                  {index === 3 && "Best practices for asset lifecycle management and performance optimization."}
                  {index === 4 && "Digital transformation strategies for modern supply chain resilience."}
                </p>

                <button
                  onClick={() => navigateToPage('articles')}
                  className="mt-2 text-sm font-medium text-[#F82B65] hover:text-[#E01E55] flex items-center gap-2"
                >
                  <span>View all articles</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// About Page
export function AboutPage({ ImageWithFallback }) {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#2F3C48] via-[#2F3C48] to-[#1a2128] text-white py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            About Alan Gulino
          </h1>
          <p className="text-xl text-gray-100">
            Leadership in Enterprise Software & Industrial Operations
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <ImageWithFallback
              src={alanGulino}
              alt="Alan Gulino"
              className="w-full rounded-2xl object-cover shadow-xl"
            />
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Alan Gulino</h2>
              <p className="text-[#F82B65] font-semibold text-lg">2BM Software</p>
            </div>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Alan Gulino is a recognized leader in enterprise software sales and business development, 
                specializing in SAP Enterprise Asset Management (EAM) solutions for asset-intensive industries. 
                With over 15 years of experience, he has helped hundreds of manufacturing, energy, and industrial 
                organizations transform their maintenance and operations strategies.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                At 2BM Software, Alan leads global business development initiatives, 
                driving strategic partnerships and delivering innovative SAP EAM implementations that reduce 
                downtime, optimize asset performance, and improve operational efficiency.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Through Mobile Workforce, Alan shares his expertise on AI-driven maintenance, predictive 
                analytics, digital supply chain transformation, and the future of frontline operations. His 
                approach combines deep technical knowledge with real-world implementation experience.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="font-semibold text-lg mb-4">Areas of Expertise</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• SAP Enterprise Asset Management (EAM) Implementation</li>
                <li>• AI & Machine Learning for Maintenance Operations</li>
                <li>• Predictive Maintenance & Asset Performance Management</li>
                <li>• Digital Supply Chain Transformation</li>
                <li>• Frontline Operations Optimization</li>
                <li>• Industrial IoT & Smart Manufacturing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-gradient-to-br from-[#2F3C48] to-[#1a2329] rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Connect with Alan</h3>
          <p className="text-xl text-gray-300 mb-8">
            Interested in learning more about SAP EAM or exploring how 2BM Software can help your organization?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.linkedin.com/in/alangulino/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white text-[#2F3C48] rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Connect on LinkedIn
            </a>
            <a href="https://2bmsoftware.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-semibold border-2 border-white/30">
              Visit 2BM Software
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// Contact Page
export function ContactPage() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 to-gray-100 py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600">
            Have questions about SAP EAM, AI operations, or digital transformation? Let's connect.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F82B65]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F82B65]"
                  placeholder="your.email@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F82B65]"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F82B65]"
                >
                  <option value="">Select a subject</option>
                  <option value="sap-eam">SAP EAM Inquiry</option>
                  <option value="ai-ops">AI for Operations</option>
                  <option value="consulting">Consulting Services</option>
                  <option value="speaking">Speaking Engagement</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F82B65]"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all text-center"
              >
                <span className="inline-block pl-2">Contact Alan</span>
              </button>

              {submitted && (
                <div className="px-4 py-3 bg-green-100 text-green-800 rounded-lg text-center font-medium">
                  ✓ Message sent! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-[#2F3C48] to-[#1a2329] rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Schedule a Conversation</h3>
              <p className="text-gray-300 mb-6">
                Book a free 10-minute "Ask Alan" session to discuss SAP EAM, maintenance strategies, 
                or digital transformation
              </p>
              <a 
                href="https://calendly.com/agu-2bm/informal-inspirational-call?utm_source=schedule_from_linkedin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#2F3C48] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                <Phone size={20} />
                <span>Book a Call</span>
              </a>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4">Other Ways to Connect</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <a href="mailto:agulino@2bm.com" className="text-[#F82B65] hover:underline">
                    agulino@2bm.com
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/alangulino/" target="_blank" rel="noopener noreferrer" className="text-[#F82B65] hover:underline">
                    Connect on LinkedIn
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Company</p>
                  <a href="https://2bmsoftware.com" target="_blank" rel="noopener noreferrer" className="text-[#F82B65] hover:underline">
                    2BM Software
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}