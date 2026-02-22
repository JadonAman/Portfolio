import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image/Visual */}
            <motion.div variants={itemVariants} className="relative">
              <div className="relative z-10">
                <div className="w-full h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-md rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden border-2 border-blue-500/30">
                  {/* Technical Circuit Pattern */}
                  <div className="relative w-full h-full">
                    {/* Animated Grid Lines */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                        {[...Array(64)].map((_, i) => (
                          <div key={i} className="border border-blue-500/20"></div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Animated Circuit Nodes */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Central Hub */}
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-xl"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-6xl">⚡</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Corner Nodes */}
                    {[
                      { top: '10%', left: '10%' },
                      { top: '10%', right: '10%' },
                      { bottom: '10%', left: '10%' },
                      { bottom: '10%', right: '10%' },
                    ].map((pos, i) => (
                      <motion.div
                        key={i}
                        style={pos}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                          duration: 3,
                          delay: i * 0.5,
                          repeat: Infinity,
                        }}
                        className="absolute w-4 h-4 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50"
                      />
                    ))}
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl -z-10 blur-xl"></div>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-100 mb-4">
                Backend & DevOps Enthusiast | Building Scalable Systems
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a Computer Science undergraduate from Chandigarh Group of Colleges with a CGPA of 8.0,
                specializing in backend development and DevOps practices. With practical experience in building APIs,
                database optimization, and CI/CD pipelines, I focus on creating robust and scalable systems.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                My journey in tech is driven by strong ownership, accountability, and continuous learning.
                I've worked as a Freelance Full-Stack Developer at Mahanth Educational Institute and Backend Developer Intern at
                PaceAssembly Tools, where I gained hands-on experience building production-ready systems.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <h4 className="text-2xl font-bold text-blue-400 mb-2">300+</h4>
                  <p className="text-gray-400">People Reached</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-blue-400 mb-2">8.0</h4>
                  <p className="text-gray-400">CGPA</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-blue-400 mb-2">4</h4>
                  <p className="text-gray-400">Years Learning</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-blue-400 mb-2">∞</h4>
                  <p className="text-gray-400">Lines of Code</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
