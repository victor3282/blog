import { Link, useLocation } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { categories } from '../../data/categories';

export function Navbar() {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="text-white font-bold text-xs tracking-wider">AI</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">ToolInsider</span>
        </Link>
      </div>
      
      <nav className="hidden lg:flex gap-6">
        <Link 
          to="/" 
          className={`text-xs font-semibold ${location.pathname === '/' ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-slate-500 hover:text-slate-800'} transition-colors`}
        >
          Home
        </Link>
        {categories.slice(0, 5).map((category) => (
          <Link 
            key={category.id} 
            to={`/category/${category.slug}`}
            className={`text-xs font-semibold ${location.pathname.includes(category.slug) ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-slate-500 hover:text-slate-800'} transition-colors`}
          >
            {category.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-3.5 w-3.5 text-slate-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search AI tools..." 
            className="bg-slate-100 border-none rounded-full py-1.5 pl-9 pr-4 text-xs w-48 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          />
        </div>
        <button className="hidden sm:block bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">
          Newsletter
        </button>
        <button className="lg:hidden p-2 text-slate-500 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100" aria-label="Menu">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
