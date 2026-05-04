import { SEO } from '../components/SEO';
import { PostCard } from '../components/PostCard';
import { posts } from '../data/posts';
import { categories } from '../data/categories';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function Home() {
  const sortedPosts = [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const featuredPost = sortedPosts[0];
  const recentPosts = sortedPosts.slice(1);
  
  const [page, setPage] = useState(1);
  const POSTS_PER_PAGE = 6;
  const paginatedPosts = recentPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const totalPages = Math.ceil(recentPosts.length / POSTS_PER_PAGE);

  const handlePrevPage = () => {
    setPage(p => Math.max(1, p - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleNextPage = () => {
    setPage(p => Math.min(totalPages, p + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEO 
        title="AI Tool Insider - Latest News, Reviews & Guides"
        description="Discover the best AI tools, tutorials, news, and generative AI guides to level up your productivity and workflow."
      />
      
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left: Featured Content & Main Feed */}
          <section className="col-span-12 xl:col-span-8 flex flex-col gap-6">
            
            {/* Category Pills */}
            <div className="flex overflow-x-auto pb-2 gap-2 hide-scrollbar">
              <Link 
                  to="/"
                  className="whitespace-nowrap px-3 py-1.5 rounded-md bg-slate-900 border border-slate-900 text-[11px] font-bold text-white transition-all uppercase tracking-wider"
                >
                  All Trends
              </Link>
              {categories.map((category) => (
                <Link 
                  key={category.id} 
                  to={`/category/${category.slug}`}
                  className="whitespace-nowrap px-3 py-1.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all uppercase tracking-wider"
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* Featured Post */}
            {featuredPost && page === 1 && (
              <PostCard post={featuredPost} featured />
            )}

            {/* Recent Posts Grid */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">Latest Updates</h2>
                <div className="h-[1px] flex-grow bg-slate-200 mx-4"></div>
                <Link to="/categories" className="text-xs font-bold text-blue-600 hover:text-blue-800">View All</Link>
              </div>
              
              {paginatedPosts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
                    {paginatedPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                    
                    {/* Mock AdSense Card within Feed */}
                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col justify-center items-center text-center shadow-md">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">Sponsored Ad</span>
                      <div className="w-full h-32 bg-slate-800 rounded-xl border border-dashed border-slate-700 flex items-center justify-center">
                        <span className="text-[10px] text-slate-500 font-medium">AdSense Placeholder</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">Scale your AI startup with cloud credits and optimized inference APIs through our partners.</p>
                    </div>
                  </div>
                  
                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between mt-12 pt-6 border-t border-slate-200 gap-4">
                      <button 
                        onClick={handlePrevPage} 
                        disabled={page === 1}
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors w-full sm:w-auto"
                      >
                        ← Previous Page
                      </button>
                      <span className="text-sm font-medium text-slate-500">
                        Page {page} of {totalPages}
                      </span>
                      <button 
                        onClick={handleNextPage} 
                        disabled={page === totalPages}
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors w-full sm:w-auto"
                      >
                        Next Page →
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-slate-500 text-sm">No more posts available.</p>
              )}
            </div>
          </section>

          {/* Right: Sidebar */}
          <aside className="col-span-12 xl:col-span-4 flex flex-col gap-6">
            
            {/* Research Hub / Trending */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 flex-grow shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-sm tracking-tight text-slate-900">Trending Research</h2>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-5">
                {recentPosts.slice(0, 5).map((post, index) => (
                  <div className="flex gap-4 group" key={post.id}>
                    <span className="text-lg font-black text-slate-200 group-hover:text-blue-100 transition-colors w-6">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <Link to={`/post/${post.slug}`}>
                        <h4 className="text-xs font-bold leading-tight text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h4>
                      </Link>
                      <p className="text-[10px] text-slate-400 mt-1.5 font-medium">{Math.floor(Math.random() * 20 + 5)}.{Math.floor(Math.random() * 9)}k views &bull; {Math.floor(Math.random() * 30 + 1)} comments</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* AdSense Sidebar Slot */}
              <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="w-full aspect-[4/3] bg-slate-200 rounded flex flex-col items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Display Ad</span>
                </div>
                <p className="text-[10px] text-center text-slate-400">Google AdSense Placeholder</p>
              </div>
            </div>

            {/* Search/Categories Footer */}
            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-blue-500 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
              <h3 className="text-sm font-bold mb-2 relative z-10">Daily AI Trends Hub</h3>
              <p className="text-[10px] text-blue-100 leading-relaxed mb-6 font-medium relative z-10">We research 1,000+ sources daily to bring you the most SEO-optimized, fact-checked AI news.</p>
              <button className="w-full py-2.5 bg-white text-blue-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors shadow-sm relative z-10">Explore Archives</button>
            </div>
            
          </aside>
          
        </div>
      </div>
    </>
  );
}
