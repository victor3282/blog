import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { format } from 'date-fns';
import { ArrowLeft, Share2, Twitter, Facebook, Linkedin } from 'lucide-react';
import { SEO } from '../components/SEO';
import { posts } from '../data/posts';
import { categories } from '../data/categories';

export function PostDetails() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Article Not Found</h1>
        <p className="text-slate-600 mb-8">The content you are looking for does not exist or has been removed.</p>
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === post.categoryId);

  return (
    <>
      <SEO 
        title={post.metaTitle}
        description={post.metaDescription}
        image={post.featuredImage.url}
        type="article"
        keywords={[post.primaryKeyword, ...post.relatedKeywords]}
      />
      
      <article className="bg-slate-50 min-h-screen">
        {/* Header Section */}
        <header className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
          <Link to="/" className="inline-flex items-center text-[10px] font-bold tracking-widest uppercase text-slate-400 hover:text-slate-900 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            {category && (
              <Link 
                to={`/category/${category.slug}`}
                className="rounded text-[10px] bg-slate-200 px-3 py-1 font-semibold text-slate-600 hover:bg-slate-300 transition-colors uppercase tracking-widest"
              >
                {category.name}
              </Link>
            )}
            <time dateTime={post.date} className="text-[10px] font-bold text-slate-400 tracking-wider">
              {format(new Date(post.date), 'MMM d, yyyy')}
            </time>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-between border-y border-slate-200 py-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-800 font-bold text-sm">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-xs text-slate-900">{post.author}</p>
                <p className="text-[10px] text-slate-500 font-medium tracking-wide">AI Tool Insider Expert</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 hidden sm:inline-block mr-2">Share:</span>
              <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors bg-white border border-slate-200 hover:border-blue-200 rounded-full shadow-sm" aria-label="Share on Twitter"><Twitter className="w-4 h-4" /></button>
              <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors bg-white border border-slate-200 hover:border-blue-200 rounded-full shadow-sm" aria-label="Share on LinkedIn"><Linkedin className="w-4 h-4" /></button>
              <button className="p-2 text-slate-400 hover:text-blue-800 transition-colors bg-white border border-slate-200 hover:border-blue-200 rounded-full shadow-sm" aria-label="Share via Link"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container mx-auto px-4 max-w-5xl mb-12">
          <figure className="rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2">
            <img 
              src={post.featuredImage.url} 
              alt={post.featuredImage.alt}
              className="w-full h-auto object-cover max-h-[500px] rounded-2xl"
            />
            <figcaption className="text-center text-[10px] text-slate-400 mt-2 p-2 font-medium">
              {post.featuredImage.alt}
            </figcaption>
          </figure>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 max-w-3xl pb-24">
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-2xl prose-img:border prose-img:border-slate-100 prose-img:shadow-sm">
            <Markdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </Markdown>
          </div>
        </div>
      </article>
    </>
  );
}
