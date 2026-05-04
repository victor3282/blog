import { SEO } from '../components/SEO';

export function Contact() {
  return (
    <>
      <SEO 
        title="Contact Us"
        description="Get in touch with the AI Tool Insider team."
      />
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-2xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Contact Us</h1>
        <p className="text-lg text-slate-600 mb-8">
          Have a unique AI tool you want us to review? Or just want to say hi? We'd love to hear from you.
        </p>
        
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name</label>
            <input 
              type="text" 
              id="name" 
              className="w-full rounded-md border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
              placeholder="Your Name"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
            <input 
              type="email" 
              id="email" 
              className="w-full rounded-md border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
            <textarea 
              id="message" 
              rows={5} 
              className="w-full rounded-md border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
              placeholder="How can we help?"
              required
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}
