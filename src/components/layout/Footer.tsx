import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export function Footer() {
  return (
    <footer className="mt-auto bg-white border-t border-slate-200 px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 flex-shrink-0 z-10 relative">
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden lg:block">Core Verticals:</span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((c) => (
             <Link key={c.id} to={`/category/${c.slug}`} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded hover:bg-slate-200 transition-colors font-semibold">
               {c.name}
             </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Link to="/about" className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">About</Link>
          <Link to="/contact" className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">Contact</Link>
          <Link to="/privacy-policy" className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">Privacy</Link>
          <Link to="/terms-of-service" className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">Terms of Service</Link>
        </div>
        <p className="text-[10px] text-slate-400 font-medium">© {new Date().getFullYear()} AI Tool Insider • SEO Grade: A+</p>
      </div>
    </footer>
  );
}
