import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { HiArrowUp } from 'react-icons/hi';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Skills', to: 'skills' },
  ];

  const resources = [
    { name: 'Blog', to: 'blog' },
    { name: 'Resume', to: 'resume' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <footer className="bg-transparent text-gray-300 px-4 border-t border-blue-500/10">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto pt-16 pb-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text-cyber mb-4">Aman Jadon</h3>
            <p className="text-gray-400 mb-4">
              Backend & DevOps enthusiast building scalable systems with strong leadership and accountability. 
              Let's create something amazing together.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://github.com/JadonAman"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-900/20 backdrop-blur-md rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 transition-all border border-blue-500/10"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://www.linkedin.com/in/jadonaman/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-900/20 backdrop-blur-md rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 transition-all border border-blue-500/10"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="hover:text-sky-500 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="hover:text-sky-500 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Your Name. Made with{' '}
              <FaHeart className="inline text-red-500 animate-pulse" /> and React
            </p>
            
            {/* Scroll to Top Button */}
            <Link to="hero" smooth={true} duration={500}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-blue-500/20 backdrop-blur-md rounded-full text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-colors border border-blue-500/30"
              >
                <HiArrowUp size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
