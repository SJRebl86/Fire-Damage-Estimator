import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  blogPosts,
  blogCategories,
  getPostsByCategory,
} from '@/data/blog';
import { SITE_NAME } from '@/lib/constants';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogCategories.map((cat) => ({ slug: cat.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const category = blogCategories.find((c) => c.slug === params.slug);
  if (!category) return {};

  return {
    title: `${category.name} Articles | ${SITE_NAME} Blog`,
    description: `Read our latest articles about ${category.name.toLowerCase()} from the restoration experts at ${SITE_NAME}.`,
  };
}

export default function CategoryPage({ params }: Props) {
  const category = blogCategories.find((c) => c.slug === params.slug);
  if (!category) notFound();

  const posts = getPostsByCategory(params.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <Link
            href="/blog"
            className="text-primary-200 hover:text-white text-sm mb-4 inline-flex items-center"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            All Posts
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {category.name}
          </h1>
          <p className="text-xl text-gray-200">
            {posts.length} article{posts.length !== 1 ? 's' : ''} in this
            category
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 border-b">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-full bg-white text-gray-700 text-sm font-medium hover:bg-primary-50 hover:text-primary-500 transition-colors border"
            >
              All Posts
            </Link>
            {blogCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat.slug === params.slug
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-500 border'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="section-padding">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No articles in this category yet. Check back soon!
              </p>
              <Link href="/blog" className="btn-primary mt-4">
                View All Posts
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gradient-to-br from-primary-100 to-primary-50 h-48 flex items-center justify-center">
                    <span className="text-6xl opacity-50">
                      {post.category === 'water-damage'
                        ? '💧'
                        : post.category === 'fire-damage'
                        ? '🔥'
                        : post.category === 'mold'
                        ? '🦠'
                        : post.category === 'storm-damage'
                        ? '⛈️'
                        : '📝'}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-semibold text-gray-900 mt-2 mb-2 hover:text-primary-500 transition-colors">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary-500 text-sm font-medium hover:underline"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
