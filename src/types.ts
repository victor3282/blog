export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  categoryId: string;
  author: string;
  date: string;
  featuredImage: {
    url: string;
    alt: string;
  };
  content: string; // Markdown content
  relatedKeywords: string[];
  primaryKeyword: string;
}
