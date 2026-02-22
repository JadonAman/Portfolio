import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiClock, HiCalendar, HiTag } from 'react-icons/hi';

const BlogModal = ({ blog, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!blog) return null;

  const renderContent = (item, index) => {
    switch (item.type) {
      case 'heading':
        return (
          <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4">
            {item.text}
          </h2>
        );
      case 'paragraph':
        return (
          <p key={index} className="text-gray-300 mb-4 leading-relaxed">
            {item.text}
          </p>
        );
      case 'code':
        return (
          <pre key={index} className="bg-gray-950/30 backdrop-blur-md rounded-lg p-4 mb-4 overflow-x-auto border border-blue-500/20">
            <code className="text-cyan-400 text-sm">{item.text}</code>
          </pre>
        );
      case 'list':
        return (
          <ul key={index} className="list-disc list-inside text-gray-300 mb-4 space-y-2">
            {item.items.map((listItem, i) => (
              <li key={i}>{listItem}</li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-gray-900/30 backdrop-blur-xl rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-blue-500/30"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gray-900/50 backdrop-blur-md border-b border-blue-500/30 p-6 z-10">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-5xl mb-3">{blog.image}</div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    {blog.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <HiCalendar className="text-blue-400" />
                      {new Date(blog.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiClock className="text-blue-400" />
                      {blog.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiTag className="text-blue-400" />
                      {blog.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="ml-4 p-2 rounded-full bg-gray-900/30 backdrop-blur-md hover:bg-gray-800/50 text-gray-400 hover:text-white transition-colors border border-blue-500/20"
                >
                  <HiX size={24} />
                </button>
              </div>

              {/* Tags */}
              {blog.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-280px)] p-6">
              <div className="prose prose-invert max-w-none">
                {blog.content?.map((item, index) => renderContent(item, index))}
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-gray-900/50 backdrop-blur-md border-t border-blue-500/30 p-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm">
                  Written by <span className="text-blue-400 font-medium">{blog.author}</span>
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BlogModal;
