import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiDownload, HiBriefcase, HiAcademicCap } from 'react-icons/hi';

const Resume = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experience = [
    {
      title: 'Freelance Full-Stack Developer',
      company: 'Mahanth Educational Institute',
      period: 'Jul 2024 – Aug 2025',
      description: 'Worked in a team of two members, served as backend developer, and collaborated with frontend developer and client.',
      achievements: [
        'Built full-stack platform with admin and user dashboards integrated with MongoDB',
        'Deployed platform on AWS, reducing course management time by 50%',
        'Delivered scalable features ensuring performance and reliability',
        'Tech: Node.js, Express, MongoDB, AWS (Lambda, S3)',
      ],
    },
    {
      title: 'Backend Developer Intern',
      company: 'PaceAssembly Tools',
      period: 'Jun 2024 – Jul 2024',
      description: 'Contributed to PHP/MySQL user management system, implemented backend features that automated admin tasks and improved performance by 30%.',
      achievements: [
        'Developed backend features automating admin tasks',
        'Enhanced front-end layouts improving usability and reducing errors',
        'Worked in 5-member team delivering project milestones on schedule',
        'Tech: PHP, MySQL, HTML, CSS',
      ],
    },
    {
      title: 'Lead Volunteer',
      company: 'Chandigarh Group of Colleges',
      period: '2023 - 2024',
      description: 'Directed a 35-member team to run a hackathon with 400+ participants, coordinated technical workshops and speaker sessions.',
      achievements: [
        'Coordinated technical workshops increasing student participation',
        'Successfully managed hackathon with 400+ participants',
        'Led 35-member team ensuring seamless execution',
      ],
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology - Computer Science',
      institution: 'Chandigarh Group of Colleges, Mohali, Punjab',
      period: '2022 – 2026',
      description: 'CGPA: 8.0 | Focus on Backend Development, DevOps, and System Design',
    },
  ];

  const certifications = [
    'Google Cybersecurity Professional Certificate (Feb 2024)',
    'MongoDB PHP Developer Path (Jul 2024)',
    'Introduction to MongoDB (Jul 2024)',
    'Introduction to SQL (Sep 2025)',
  ];

  return (
    <section id="resume" className="py-20 px-4">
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
              Resume
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
              My professional journey and qualifications
            </p>
            
            {/* Download Resume Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors shadow-lg"
            >
              <HiDownload size={20} />
              <span>Download PDF</span>
            </motion.button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Experience Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <HiBriefcase className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-100">
                  Experience
                </h3>
              </div>

              <div className="space-y-8">
                {experience.map((job, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="relative pl-8 pb-8 border-l-2 border-blue-500 last:pb-0"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full" />

                    <div className="bg-gray-900/20 backdrop-blur-md rounded-lg p-6 shadow-md border border-blue-500/10">
                      <div className="mb-2">
                        <h4 className="text-xl font-bold text-gray-100">
                          {job.title}
                        </h4>
                        <p className="text-blue-400 font-medium">{job.company}</p>
                        <p className="text-gray-400 text-sm">
                          {job.period}
                        </p>
                      </div>
                      
                      <p className="text-gray-300 mb-3">
                        {job.description}
                      </p>

                      <ul className="space-y-1">
                        {job.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-gray-400 text-sm flex items-start">
                            <span className="text-blue-400 mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education & Certifications Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Education */}
              <div className="mb-12">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <HiAcademicCap className="text-white text-2xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-100">
                    Education
                  </h3>
                </div>

                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      className="bg-gray-900/20 backdrop-blur-md rounded-lg p-6 shadow-md border border-blue-500/10"
                    >
                      <h4 className="text-xl font-bold text-gray-100 mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-blue-400 font-medium">{edu.institution}</p>
                      <p className="text-gray-400 text-sm mb-2">
                        {edu.period}
                      </p>
                      <p className="text-gray-300">
                        {edu.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="text-2xl font-bold text-gray-100 mb-6">
                  Certifications
                </h3>
                <div className="bg-gray-900/20 backdrop-blur-md rounded-lg p-6 shadow-md border border-blue-500/10">
                  <ul className="space-y-3">
                    {certifications.map((cert, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-300"
                      >
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-3" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
