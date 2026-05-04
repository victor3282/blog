import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { PostCard } from '../components/PostCard';
import { posts } from '../data/posts';
import { categories } from '../data/categories';
import { ArrowLeft } from 'lucide-react';

export function Category() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find(c => c.slug === slug);
  
  if (!category) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Category Not Found</h1>
        <p className="text-slate-600 mb-8">The category you are looking for does not exist.</p>
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  const categoryPosts = posts
    .filter(p => p.categoryId === category.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <SEO 
        title={`${category.name} AI Tools & News`}
        description={category.description}
      />
      
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 py-16 md:py-24 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            {category.name}
          </h1>
          <p className="text-lg text-slate-600">
            {category.description}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {categoryPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
            <h3 className="text-xl font-medium text-slate-900 mb-2">No posts yet</h3>
            <p className="text-slate-500">We are currently writing amazing content for this category. Check back soon!</p>
          </div>
        )}
      </div>
    </>
  );
}
