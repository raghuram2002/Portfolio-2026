import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      type: 'work',
      icon: <Briefcase size={24} />,
      title: 'Frontend Developer Intern',
      company: 'Tech Solutions Inc.',
      period: 'Jun 2023 - Dec 2023',
      description:
        'Developed responsive web applications using React and TypeScript. Collaborated with design and backend teams to implement new features. Improved application performance by 30% through code optimization.',
      skills: ['React', 'TypeScript', 'REST APIs', 'Git'],
    },
    {
      type: 'education',
      icon: <GraduationCap size={24} />,
      title: 'Bachelor of Technology',
      company: 'University of Technology',
      period: '2020 - 2024',
      description:
        'Computer Science Engineering with focus on web technologies, data structures, algorithms, and software engineering principles. CGPA: 8.5/10',
      skills: ['CS Fundamentals', 'Data Structures', 'Algorithms', 'DBMS'],
    },
    {
      type: 'work',
      icon: <Briefcase size={24} />,
      title: 'Full Stack Developer Intern',
      company: 'Startup Hub',
      period: 'Jan 2024 - May 2024',
      description:
        'Built and deployed full-stack applications using MERN stack. Implemented authentication, database design, and RESTful APIs. Mentored junior developers and conducted code reviews.',
      skills: ['MERN Stack', 'MongoDB', 'Express', 'Node.js'],
    },
    {
      type: 'achievement',
      icon: <Award size={24} />,
      title: 'Hackathon Winner',
      company: 'National Tech Fest 2023',
      period: 'Oct 2023',
      description:
        'Won first place in a 24-hour hackathon by building an AI-powered task management application. Led a team of 4 developers and presented the solution to industry experts.',
      skills: ['Leadership', 'React', 'AI Integration', 'Team Work'],
    },
  ];

  const getIconColor = (type) => {
    switch (type) {
      case 'work':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'education':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400';
      case 'achievement':
        return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Experience & <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and learning milestones
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                }
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1 md:w-1/2" />

                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                  <div className={`p-3 rounded-full ${getIconColor(exp.type)} shadow-lg`}>
                    {exp.icon}
                  </div>
                </div>

                <div className={`flex-1 md:w-1/2 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16'} pl-20`}>
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">
                        {exp.company}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {exp.period}
                      </p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
