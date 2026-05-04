import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-4 z-50 shadow-2xl">
      <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-slate-300 text-sm">
          We use cookies to analyze website traffic, personalize content, and to serve ads (e.g. Google AdSense). 
          By clicking "Accept", you consent to our use of cookies according to our{' '}
          <Link to="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Privacy Policy</Link> and{' '}
          <Link to="/terms-of-service" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Terms of Service</Link>.
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={() => setShow(false)} 
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors"
          >
            Decline
          </button>
          <button 
            onClick={() => {
              localStorage.setItem('cookie-consent', 'true');
              setShow(false);
            }} 
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
