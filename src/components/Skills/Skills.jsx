import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaReact, FaNode, FaPython, FaDocker, FaGitAlt, FaAws,
  FaJava, FaPhp, FaJs, FaLinux, FaDatabase
} from 'react-icons/fa';
import { 
  SiMongodb, SiMysql, SiJenkins, 
  SiTailwindcss
} from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Backend & Databases',
      skills: [
        { name: 'Node.js', icon: <FaNode />, level: 85 },
        { name: 'Express.js', icon: <FaNode />, level: 85 },
        { name: 'PHP', icon: <FaPhp />, level: 75 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'MySQL', icon: <SiMysql />, level: 80 },
        { name: 'Redis', icon: <FaDatabase />, level: 75 },
      ],
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'AWS', icon: <FaAws />, level: 80 },
        { name: 'Docker', icon: <FaDocker />, level: 85 },
        { name: 'Jenkins', icon: <SiJenkins />, level: 75 },
        { name: 'CI/CD', icon: <FaGitAlt />, level: 80 },
        { name: 'Linux', icon: <FaLinux />, level: 85 },
        { name: 'Git', icon: <FaGitAlt />, level: 90 },
      ],
    },
    {
      title: 'Programming & Frontend',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 85 },
        { name: 'JavaScript', icon: <FaJs />, level: 85 },
        { name: 'Python', icon: <FaPython />, level: 70 },
        { name: 'React', icon: <FaReact />, level: 80 },
        { name: 'HTML/CSS', icon: <FaDatabase />, level: 85 },
        { name: 'REST APIs', icon: <FaNode />, level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4">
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
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          {/* Skills Categories */}
          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              >
                <h3 className="text-2xl font-bold text-gray-100 mb-6 text-center">
                  {category.title}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                      transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      className="bg-gray-900/20 backdrop-blur-md rounded-lg p-4 hover:shadow-lg transition-shadow border border-blue-500/10"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="text-blue-400 text-2xl">
                            {skill.icon}
                          </span>
                          <span className="font-semibold text-gray-100">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-blue-400 font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-900/30 backdrop-blur-sm rounded-full h-2 overflow-hidden border border-blue-500/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3 }}
                          className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
