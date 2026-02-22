import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  HiCode, HiDeviceMobile, HiColorSwatch, HiLightningBolt,
  HiChartBar, HiCloud 
} from 'react-icons/hi';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: <HiCode />,
      title: 'Backend Development',
      description: 'Robust and scalable backend systems built with Java, PHP, and Node.js, focusing on API development and database optimization.',
      features: ['RESTful APIs', 'Database Design', 'Authentication & Security'],
    },
    {
      icon: <HiCloud />,
      title: 'Cloud & Hosting',
      description: 'Deploy and host your applications on AWS with optimized infrastructure for performance, scalability, and reliability.',
      features: ['AWS Deployment', 'Server Configuration', 'Load Balancing'],
    },
    {
      icon: <HiLightningBolt />,
      title: 'DevOps & CI/CD',
      description: 'Automated deployment pipelines and continuous integration using Docker, Jenkins, and modern DevOps practices.',
      features: ['CI/CD Pipelines', 'Docker Containerization', 'Automated Testing'],
    },
    {
      icon: <HiCode />,
      title: 'Fullstack Web Development',
      description: 'Complete web applications from frontend to backend, delivering responsive and interactive user experiences.',
      features: ['React Frontend', 'Backend Integration', 'Responsive Design'],
    },
    {
      icon: <HiChartBar />,
      title: 'System Monitoring',
      description: 'Comprehensive monitoring solutions with Prometheus and Grafana for real-time insights and performance tracking.',
      features: ['Performance Monitoring', 'Log Management', 'Alert Systems'],
    },
    {
      icon: <HiCloud />,
      title: 'Application Management',
      description: 'End-to-end application management including maintenance, updates, optimization, and technical support.',
      features: ['System Maintenance', 'Performance Optimization', 'Technical Support'],
    },
  ];

  return (
    <section id="services" className="py-20 px-4">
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
              Services I Offer
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive solutions to bring your digital ideas to life
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-900/20 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all group border border-blue-500/20"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-3xl group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-100 mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-gray-400 text-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-blue-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-12"
          >
            <p className="text-gray-300 mb-4">
              Interested in working together?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors shadow-lg"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
