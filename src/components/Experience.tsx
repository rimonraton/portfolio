import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Senior Programmer',
      company: 'Darco Technologies Ltd.',
      location: 'Dhaka, Bangladesh',
      period: '2018 – Present',
      current: true,
      responsibilities: [
        'Architecting enterprise SaaS & multi-service HMS platforms using NestJS, React 19, TypeScript, Laravel, PostgreSQL, Redis, and Python FastAPI',
        'Building real-time AI voice & clinical copilot systems with Amazon Bedrock, Google Gemini Live API, Google ADK, and WebRTC',
        'Delivering serverless cloud backends (AWS Amplify, AppSync GraphQL, Lambda, DynamoDB, Cognito) and cross-platform apps across Electron, Play Store, App Store, and TestFlight',
        'Implementing Dockerized CI/CD matrix pipelines, runtime kill switches, and automated testing best practices',
        'Mentoring engineers, leading code reviews, and collaborating with international healthcare & SaaS stakeholders',
      ],
      technologies: [
        'TypeScript',
        'React 19',
        'NestJS',
        'React Native / Expo',
        'Electron',
        'FastAPI',
        'Laravel',
        'AWS Serverless',
        'Bedrock & Gemini Live',
        'Docker',
      ],
    },
    {
      title: 'Programmer',
      company: 'Enter Technologies Ltd.',
      location: 'Dhaka, Bangladesh',
      period: '2015 – 2017',
      responsibilities: [
        'Developed full-stack web applications using PHP and JavaScript',
        'Built RESTful APIs and integrated third-party services',
        'Implemented responsive frontend designs with Vue.js',
        'Optimized database queries and application performance',
        'Participated in agile development processes',
      ],
      technologies: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'jQuery'],
    },
    {
      title: 'IT Manager',
      company: 'Profound Radiance',
      location: 'Dhaka, Bangladesh',
      period: '2014 – 2015',
      responsibilities: [
        'Managed IT infrastructure and team operations',
        'Developed custom business applications',
        'Implemented security protocols and backup systems',
        'Provided technical support and training',
        'Coordinated with vendors and stakeholders',
      ],
      technologies: ['Web Development', 'System Administration', 'Database Management'],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Experience
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
              My journey through the tech industry
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="md:w-1/2 md:px-8">
                    {index % 2 === 0 ? (
                      <div className="md:text-right">
                        <div
                          className={`inline-block bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 ${
                            exp.current
                              ? 'border-blue-600'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          {exp.current && (
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-4">
                              Current Position
                            </span>
                          )}
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 mb-2 md:justify-end">
                            <Briefcase className="w-4 h-4 text-blue-600" />
                            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                              {exp.company}
                            </p>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {exp.location}
                          </p>
                          <div className="flex items-center gap-2 mb-6 md:justify-end">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {exp.period}
                            </p>
                          </div>
                          <ul className="space-y-2 mb-6 md:text-right">
                            {exp.responsibilities.map((resp, rIndex) => (
                              <li
                                key={rIndex}
                                className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"
                              >
                                {resp}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 md:justify-end">
                            {exp.technologies.map((tech, tIndex) => (
                              <span
                                key={tIndex}
                                className="px-3 py-1 bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-gray-800 shadow-lg"></div>
                  </div>

                  <div className="md:w-1/2 md:px-8">
                    {index % 2 !== 0 ? (
                      <div>
                        <div
                          className={`inline-block bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 ${
                            exp.current
                              ? 'border-blue-600'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          {exp.current && (
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-4">
                              Current Position
                            </span>
                          )}
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 mb-2">
                            <Briefcase className="w-4 h-4 text-blue-600" />
                            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                              {exp.company}
                            </p>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {exp.location}
                          </p>
                          <div className="flex items-center gap-2 mb-6">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {exp.period}
                            </p>
                          </div>
                          <ul className="space-y-2 mb-6">
                            {exp.responsibilities.map((resp, rIndex) => (
                              <li
                                key={rIndex}
                                className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"
                              >
                                {resp}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, tIndex) => (
                              <span
                                key={tIndex}
                                className="px-3 py-1 bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
