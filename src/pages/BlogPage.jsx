import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiCalendar, HiClock, HiArrowLeft } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import BlogModal from '../components/Blog/BlogModal';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Load all blog posts
    const loadBlogs = async () => {
      const blogModules = import.meta.glob('../data/blog/*.json');
      const loadedBlogs = [];

      for (const path in blogModules) {
        const blog = await blogModules[path]();
        loadedBlogs.push(blog.default);
      }

      // Sort by date (newest first)
      loadedBlogs.sort((a, b) => new Date(b.date) - new Date(a.date));
      setBlogs(loadedBlogs);
    };

    loadBlogs();
  }, []);

  const categories = ['All', ...new Set(blogs.map((blog) => blog.category))];
  const filteredBlogs = filter === 'All' 
    ? blogs 
    : blogs.filter((blog) => blog.category === filter);

  const handleReadMore = (blog) => {
    setSelectedBlog(blog);
    setIsModalOpen(true);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-transparent py-20 px-4">
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
          >
            <HiArrowLeft />
            <span>Back to Home</span>
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            All Blog Posts
          </h1>
          <p className="text-gray-400 text-lg">
            Insights, tutorials, and thoughts on web development and technology
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === category
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                  : 'bg-gray-900/20 backdrop-blur-md text-gray-400 hover:bg-gray-900/40 hover:text-white border border-blue-500/20'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900/20 backdrop-blur-md rounded-xl shadow-lg overflow-hidden group cursor-pointer border border-blue-500/20 hover:border-blue-500/50 transition-all"
            >
              {/* Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {blog.image}
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full mb-3 border border-blue-500/20">
                  {blog.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-400 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <HiCalendar className="text-blue-400" />
                    {new Date(blog.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiClock className="text-blue-400" />
                    {blog.readTime}
                  </span>
                </div>

                {/* Read More Button */}
                <button
                  onClick={() => handleReadMore(blog)}
                  className="w-full px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg font-medium hover:bg-blue-500 hover:text-white transition-all border border-blue-500/20 hover:border-blue-500"
                >
                  Read More
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* No Results */}
        {filteredBlogs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-400 text-lg">No blog posts found in this category.</p>
          </motion.div>
        )}
      </div>

      {/* Blog Modal */}
      <BlogModal
        blog={selectedBlog}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      </div>
    </>
  );
};

export default BlogPage;
