import { SEO } from '../components/SEO';

export function PrivacyPolicy() {
  return (
    <>
      <SEO 
        title="Privacy Policy"
        description="Privacy Policy for AI Tool Insider"
      />
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-blue max-w-none">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            At AI Tool Insider, accessible from our website, one of our main priorities is the privacy of our visitors. 
            This Privacy Policy document contains types of information that is collected and recorded by AI Tool Insider 
            and how we use it.
          </p>
          <h2>Log Files</h2>
          <p>
            AI Tool Insider follows a standard procedure of using log files. These files log visitors when they visit 
            websites. All hosting companies do this and a part of hosting services' analytics. The information collected 
            by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date 
            and time stamp, referring/exit pages, and possibly the number of clicks.
          </p>
          <h2>Cookies and Web Beacons</h2>
          <p>
            Like any other website, AI Tool Insider uses 'cookies'. These cookies are used to store information including 
            visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is 
            used to optimize the users' experience by customizing our web page content based on visitors' browser type 
            and/or other information.
          </p>
          <h2>Google DoubleClick DART Cookie</h2>
          <p>
            Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads 
            to our site visitors based upon their visit to www.website.com and other sites on the internet. However, 
            visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy 
            Policy at the following URL – <a href="https://policies.google.com/technologies/ads">https://policies.google.com/technologies/ads</a>
          </p>
          <h2>Consent</h2>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
          </p>
        </div>
      </div>
    </>
  );
}
