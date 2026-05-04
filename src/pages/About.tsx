import { SEO } from '../components/SEO';

export function About() {
  return (
    <>
      <SEO 
        title="About Us | AI Tool Insider"
        description="Learn more about AI Tool Insider, our mission, and the team behind the best AI tool reviews and tutorials."
      />
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">About Us</h1>
        <div className="prose prose-blue max-w-none prose-slate">
          <p className="text-lg text-slate-600 mb-6">
            Welcome to <strong>AI Tool Insider</strong>, your number one source for all things artificial intelligence. We're dedicated to giving you the very best of AI news, tutorials, and deep-dive tool reviews, with a focus on productivity, generative AI, and real-world applications.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Mission</h2>
          <p className="text-slate-600 mb-6">
            Our mission is simple: to democratize artificial intelligence. The AI landscape is moving at breakneck speed, with new tools launching daily. We aim to cut through the noise, providing our readers with clear, actionable insights so they can leverage AI to level up their workflows, careers, and businesses.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">What We Do</h2>
          <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
            <li><strong>In-Depth Reviews:</strong> We test and analyze the latest AI tools—from image generators to autonomous coding agents—so you don't have to guess what works.</li>
            <li><strong>Comprehensive Tutorials:</strong> Step-by-step guides helping you implement AI solutions effectively.</li>
            <li><strong>Industry News:</strong> Timely updates on major AI shifts, open-source models, and enterprise trends.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Commitment to Quality</h2>
          <p className="text-slate-600 mb-6">
            We research thoroughly before publishing. Whether we're exploring multi-agent workflows or the latest in local LLMs, our content is crafted to be highly informative, objective, and easy to digest for both beginners and seasoned tech professionals.
          </p>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 mt-12 text-center">
            <h3 className="text-xl font-bold text-blue-900 mb-3">Join the Conversation</h3>
            <p className="text-blue-800 mb-6">
              Have questions or want us to feature a specific tool? We'd love to hear from you.
            </p>
            <a href="/contact" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition-colors">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
