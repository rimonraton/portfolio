import { Award, Target, Users, Zap } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: Target,
      title: 'Performance Optimization',
      description: 'Expert in optimizing application performance and database queries',
    },
    {
      icon: Zap,
      title: 'Cloud Architecture',
      description: 'Specialized in AWS serverless and cloud-native solutions',
    },
    {
      icon: Users,
      title: 'Client Communication',
      description: 'Strong collaboration skills with international clients',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Implementing CI/CD workflows and best practices',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                With over 8 years of experience in scalable web development, I specialize in
                building robust SaaS platforms and enterprise applications. My expertise spans
                across backend architecture, API integration, and modern frontend technologies.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Currently serving as a Senior Programmer at Darco Technologies Ltd., I've
                successfully delivered complex projects ranging from behavioral health platforms
                to e-learning systems, leveraging cutting-edge technologies like AWS Amplify,
                Laravel, and React.
              </p>
              <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-lg border-l-4 border-blue-600">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  Certification
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Oracle Certified Java SE 6 Professional
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl shadow-xl">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-3xl font-bold mb-2">Troubleshooting</h3>
                <p className="text-blue-100">Rapid problem identification and resolution</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">CI/CD Workflows</h3>
                <p className="text-blue-100">Automated deployment and testing pipelines</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Architecture</h3>
                <p className="text-blue-100">Scalable backend and cloud solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
