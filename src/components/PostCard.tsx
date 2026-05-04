import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Post } from '../types';
import { categories } from '../data/categories';

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export function PostCard({ post, featured = false }: PostCardProps) {
  const category = categories.find(c => c.id === post.categoryId);

  if (featured) {
    return (
      <article className="relative group h-[400px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
        <Link to={`/post/${post.slug}`} className="absolute inset-0 z-30"></Link>
        <img 
            src={post.featuredImage.url} 
            alt={post.featuredImage.alt}
            className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 transition-opacity duration-300"></div>
        <div className="absolute top-6 left-6 z-20 flex gap-2">
          {category && (
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">{category.name}</span>
          )}
          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">5 min read</span>
        </div>
        <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 z-20">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4 tracking-tight group-hover:text-blue-100 transition-colors">
            {post.title}
          </h1>
          <p className="hidden sm:block text-slate-200 text-sm max-w-2xl line-clamp-2">
            {post.metaDescription}
          </p>
          <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-slate-700 font-bold text-xs">{post.author.charAt(0)}</div>
              <span className="text-white text-xs font-medium">{post.author} • {format(new Date(post.date), 'MMM d, yyyy')}</span>
            </div>
            <div className="hidden sm:block h-4 w-[1px] bg-white/30"></div>
            <span className="hidden sm:block text-white/80 text-xs italic line-clamp-1 max-w-[200px]">Target Keyword: {post.primaryKeyword}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-blue-500 hover:shadow-md transition-all duration-300 group">
      <Link to={`/post/${post.slug}`} className="block w-full overflow-hidden aspect-[16/9] rounded-xl mb-4 relative">
        <img 
          src={post.featuredImage.url} 
          alt={post.featuredImage.alt}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 border border-black/5 rounded-xl"></div>
      </Link>
      <div className="flex flex-col flex-grow">
        <div>
           {category && (
            <Link to={`/category/${category.slug}`} className="inline-block relative z-10">
              <span className="text-[10px] text-blue-600 font-bold tracking-widest uppercase hover:text-blue-800 transition-colors">{category.name}</span>
            </Link>
          )}
          <Link to={`/post/${post.slug}`} className="block mt-1">
            <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
               {post.title}
            </h3>
          </Link>
        </div>
        <p className="text-xs text-slate-500 mt-3 line-clamp-3">
          {post.metaDescription}
        </p>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[10px] font-medium text-slate-500">{post.author}</span>
        <time dateTime={post.date} className="text-[10px] text-slate-400">
          {format(new Date(post.date), 'MMM d, yyyy')}
        </time>
      </div>
    </article>
  );
}
