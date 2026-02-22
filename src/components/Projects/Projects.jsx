import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      id: 1,
      title: 'Multi-Auth Backend with RBAC',
      description: 'Node.js backend for 300+ concurrent users with JWT, OAuth2, API Key authentication, and Redis caching. Secure role-based access with password hashing and event logging.',
      image: '🔐',
      tech: ['Node.js', 'Express', 'MongoDB', 'Redis', 'JWT'],
      github: 'https://github.com/JadonAman',
      live: 'https://github.com/JadonAman',
    },
    {
      id: 2,
      title: 'Full-Stack Educational Platform',
      description: 'Complete platform with admin and user dashboards integrated with MongoDB. Deployed on AWS with Lambda and S3, reducing course management time by 50%.',
      image: '🎓',
      tech: ['Node.js', 'Express', 'MongoDB', 'AWS Lambda', 'S3'],
      github: 'https://github.com/JadonAman',
      live: 'https://github.com/JadonAman',
    },
    {
      id: 3,
      title: 'Modern Portfolio with 3D',
      description: 'Interactive portfolio with 3D animations using Three.js, responsive design, and PHP backend for contact form integration.',
      image: '🌐',
      tech: ['React', 'TypeScript', 'Three.js', 'PHP', 'Tailwind'],
      github: 'https://github.com/JadonAman',
      live: 'https://genesisoftwares.com',
    },
    {
      id: 4,
      title: 'Department Event Website',
      description: 'Interactive event website with responsive layout for 300+ participants, featuring event listings with descriptions, venues, and timings.',
      image: '🎯',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/JadonAman',
      live: 'https://genesisoftwares.com/webdevsummit',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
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
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and creativity
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-900/20 backdrop-blur-md rounded-xl shadow-lg overflow-hidden group border border-blue-500/20"
              >
                {/* Project Image/Icon */}
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm rounded-full border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <FaGithub size={20} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <FaExternalLinkAlt size={18} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
