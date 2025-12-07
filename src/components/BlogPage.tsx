import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Decentralized Wireless Networks',
    excerpt: 'Exploring how decentralized networks are revolutionizing connectivity...',
    date: 'March 15, 2024',
    image: 'https://images.unsplash.com/photo-1526666923127-b2970f64b422?auto=format&fit=crop&q=80',
    category: 'Technology'
  },
  {
    id: 2,
    title: 'Maximizing Your 5G Hotspot Earnings',
    excerpt: 'Learn the best strategies for optimizing your hotspot placement and earnings...',
    date: 'March 12, 2024',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80',
    category: 'Guides'
  },
  {
    id: 3,
    title: 'Understanding MOBILE Token Economics',
    excerpt: 'A deep dive into the tokenomics of the MOBILE reward system...',
    date: 'March 10, 2024',
    image: 'https://images.unsplash.com/photo-1519389950473-adb5f857fb3d?auto=format&fit=crop&q=80',
    category: 'Crypto'
  },
  {
    id: 4,
    title: 'Community Spotlight: Top Network Contributors',
    excerpt: 'Highlighting the success stories of our most active network participants...',
    date: 'March 8, 2024',
    image: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&q=80',
    category: 'Community'
  },
  {
    id: 5,
    title: 'Network Coverage Expansion: Q1 2024 Report',
    excerpt: 'Analyzing the growth and development of our network coverage...',
    date: 'March 5, 2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
    category: 'Reports'
  },
  {
    id: 6,
    title: 'Technical Deep Dive: CBRS Technology',
    excerpt: 'Understanding the technical aspects of CBRS and its implementation...',
    date: 'March 1, 2024',
    image: 'https://images.unsplash.com/photo-1517436073-3b3ee1ee4544?auto=format&fit=crop&q=80',
    category: 'Technical'
  }
];

function BlogPage() {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Latest Updates</h1>
        <p className="text-gray-400 text-lg">Stay informed about network developments, technical updates, and community news.</p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-4 mb-12">
        {['All', 'Technology', 'Guides', 'Crypto', 'Community', 'Reports', 'Technical'].map((category) => (
          <button
            key={category}
            className="px-4 py-2 rounded-full bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#2a2a2a] transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-[#1a1a1a] rounded-lg overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-sm text-blue-500">{post.category}</span>
                <span className="mx-2 text-gray-600">•</span>
                <span className="text-sm text-gray-400">{post.date}</span>
              </div>
              <h2 className="text-xl font-semibold mb-3">{post.title}</h2>
              <p className="text-gray-400 mb-4">{post.excerpt}</p>
              <Link
                to={`/blog/post-${post.id}`}
                className="text-blue-500 hover:text-blue-400 inline-flex items-center"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter */}
      <div className="mt-16 bg-[#1a1a1a] rounded-lg p-8">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <p className="text-gray-400 mb-6">
            Get the latest updates about network developments and opportunities delivered to your inbox.
          </p>
          <form className="flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BlogPage;