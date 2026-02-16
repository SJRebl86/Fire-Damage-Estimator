import { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts, blogCategories } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Restoration Blog | Tips, Guides & Industry News',
  description:
    'Expert tips and guides on water damage, fire damage, mold prevention, and property restoration from Edmondson Restoration in Columbia, SC.',
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Restoration Blog
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Expert tips, guides, and industry news to help you protect your
            property and make informed decisions.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 border-b">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-full bg-primary-500 text-white text-sm font-medium"
            >
              All Posts
            </Link>
            {blogCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className="px-4 py-2 rounded-full bg-white text-gray-700 text-sm font-medium hover:bg-primary-50 hover:text-primary-500 transition-colors border"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => {
              const category = blogCategories.find(
                (c) => c.slug === post.category
              );
              return (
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
                    <div className="flex items-center gap-3 mb-3">
                      {category && (
                        <Link
                          href={`/blog/category/${category.slug}`}
                          className="text-xs font-medium text-primary-500 bg-primary-50 px-2 py-1 rounded"
                        >
                          {category.name}
                        </Link>
                      )}
                      <span className="text-xs text-gray-500">
                        {post.readTime}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary-500 transition-colors">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 text-sm mb-4">
                      {post.excerpt}
                    </p>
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
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
