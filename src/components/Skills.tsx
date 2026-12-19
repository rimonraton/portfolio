import { Server, Code, Cloud, Database, Wrench, Layout } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: Server,
      title: 'Backend',
      color: 'from-red-500 to-orange-500',
      skills: [
        'PHP',
        'Laravel (5–12.x)',
        'REST APIs',
        'Node.js',
        'GraphQL',
        'Microservices',
      ],
    },
    {
      icon: Layout,
      title: 'Frontend',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        'React.js',
        'Vue.js',
        'TypeScript',
        'Tailwind CSS',
        'Bootstrap',
        'JavaScript ES6+',
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud/DevOps',
      color: 'from-purple-500 to-pink-500',
      skills: [
        'Linux Ubuntu',
        'Virtual Machine',
        'Google Cloud Server',
        'GitHub Actions',
        'Digital Ocean',
        'Contabo Server',
        'cPanel Hosting',
        'AWS Amplify',
        'AWS Lambda',
        'AWS Cognito',
        'CloudWatch',
        'Terraform',
        'GitLab CI/CD',
      ],
    },
    {
      icon: Database,
      title: 'Databases',
      color: 'from-green-500 to-teal-500',
      skills: [
        'MySQL',
        'DynamoDB',
        'RDS',
        'PostgreSQL',
        'Redis',
        'Database Optimization',
      ],
    },
    {
      icon: Wrench,
      title: 'Tools & Other',
      color: 'from-yellow-500 to-amber-500',
      skills: [
        'Docker',
        'WebSockets',
        'Nginx/Apache',
        'SSL Setup',
        'Git',
        'Firebase',
      ],
    },
    {
      icon: Code,
      title: 'Integration',
      color: 'from-indigo-500 to-blue-500',
      skills: [
        'Payment Gateways',
        'SMS APIs',
        'Google Maps API',
        'Third-party APIs',
        'OAuth',
        'Webhooks',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
              Technologies I work with to build exceptional solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-br ${category.color} shadow-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full shadow-lg">
              <p className="text-lg font-semibold">
                Constantly learning and adapting to new technologies
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
