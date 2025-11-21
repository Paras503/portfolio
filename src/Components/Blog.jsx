import React from 'react';

export default function Blog() {
  const blogPosts = [
    {
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop',
      category: 'Design',
      date: 'Feb 23, 2024',
      title: 'Design conferences in 2024',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop',
      category: 'Development',
      date: 'Feb 20, 2024',
      title: 'Best fonts every designer should know',
      excerpt: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.'
    },
    {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
      category: 'Technology',
      date: 'Feb 18, 2024',
      title: 'The future of web development',
      excerpt: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.'
    },
    {
      image: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400&h=250&fit=crop',
      category: 'Tutorial',
      date: 'Feb 15, 2024',
      title: 'Getting started with React hooks',
      excerpt: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.'
    }
  ];

  return (
    <div className="section">
      <h1 className="section-title">Blog</h1>
      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <article key={index} className="blog-card">
            <img src={post.image} alt={post.title} className="blog-image" />
            <div className="blog-content">
              <span className="blog-date">{post.category} • {post.date}</span>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}