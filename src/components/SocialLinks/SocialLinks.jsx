import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaGithub, FaLinkedin
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const SocialLinks = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const socialPlatforms = [
    {
      name: 'GitHub',
      icon: <FaGithub />,
      url: 'https://github.com/JadonAman',
      followers: 'Open Source',
      color: 'hover:bg-blue-500/10',
      description: 'Code repositories & projects',
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin />,
      url: 'https://www.linkedin.com/in/jadonaman/',
      followers: 'Professional',
      color: 'hover:bg-blue-600',
      description: 'Professional network & experience',
    },
    {
      name: 'LeetCode',
      icon: <SiLeetcode />,
      url: 'https://leetcode.com/amanjadon01',
      followers: '200+ Solved',
      color: 'hover:bg-orange-500',
      description: 'Competitive programming & problem solving',
    },
  ];

  return (
    <section id="social" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Let's Connect
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Follow me on social media for updates, tutorials, and connect with me across platforms
            </p>
          </div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {socialPlatforms.map((platform, index) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`bg-gray-900/20 backdrop-blur-md rounded-xl p-6 shadow-lg ${platform.color} transition-all duration-300 group relative overflow-hidden border border-blue-500/20`}
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="text-4xl text-gray-400 group-hover:text-white transition-colors mb-3 flex justify-center">
                    {platform.icon}
                  </div>

                  {/* Platform Name */}
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors text-center mb-1">
                    {platform.name}
                  </h3>

                  {/* Followers */}
                  <p className="text-sm text-gray-500 group-hover:text-white transition-colors text-center mb-2">
                    {platform.followers} followers
                  </p>

                  {/* Description */}
                  <p className="text-xs text-gray-600 group-hover:text-white transition-colors text-center">
                    {platform.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Stats Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 bg-gray-900/20 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-blue-500/20"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">2.5K+</div>
                <p className="text-gray-400">Total Followers</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">150+</div>
                <p className="text-gray-400">Posts Shared</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                <p className="text-gray-400">Contributions</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">20+</div>
                <p className="text-gray-400">Projects Starred</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialLinks;
