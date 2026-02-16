import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, blogCategories, getPostBySlug } from '@/data/blog';
import { SITE_NAME } from '@/lib/constants';
import EmergencyCTA from '@/components/EmergencyCTA';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${SITE_NAME} Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const category = blogCategories.find((c) => c.slug === post.category);
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* Header */}
        <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white">
          <div className="container-custom px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                {category && (
                  <Link
                    href={`/blog/category/${category.slug}`}
                    className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full"
                  >
                    {category.name}
                  </Link>
                )}
                <span className="text-sm text-gray-300">{post.readTime}</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-gray-300 text-sm">
                <span>By {post.author}</span>
                <span>·</span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <div className="prose prose-lg prose-gray max-w-none">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2
                      key={index}
                      className="text-2xl font-bold text-gray-900 mt-8 mb-4"
                    >
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3
                      key={index}
                      className="text-xl font-semibold text-gray-900 mt-6 mb-3"
                    >
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                return (
                  <p key={index} className="text-gray-600 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Author / CTA */}
            <div className="mt-12 bg-primary-50 rounded-xl p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Need Professional Restoration Help?
              </h3>
              <p className="text-gray-600 mb-4">
                Edmondson Restoration provides 24/7 emergency property
                restoration services in Columbia, SC and the surrounding
                Carolinas region.
              </p>
              <Link href="/contact" className="btn-primary">
                Get a Free Estimate
              </Link>
            </div>
          </div>
        </section>
      </article>

      {/* Related Posts */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((rPost) => (
              <Link
                key={rPost.slug}
                href={`/blog/${rPost.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-500 transition-colors">
                  {rPost.title}
                </h3>
                <p className="text-gray-600 text-sm">{rPost.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
