import { Server, Code, Cloud, Database, Bot, Layout, Smartphone } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: Layout,
      title: 'Frontend, Mobile & Desktop',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        'TypeScript',
        'React 19',
        'Next.js',
        'React Native / Expo',
        'Flutter',
        'Electron',
        'Vue.js',
        'Tailwind CSS',
        'Three.js',
        'PWA',
      ],
    },
    {
      icon: Server,
      title: 'Backend & API Architecture',
      color: 'from-red-500 to-orange-500',
      skills: [
        'NestJS',
        'Python FastAPI',
        'PHP / Laravel (5–12.x)',
        'Node.js',
        'GraphQL / AppSync',
        'REST APIs',
        'Microservices',
        'TypeORM',
        'WebSockets',
      ],
    },
    {
      icon: Bot,
      title: 'AI Systems & Real-Time Voice',
      color: 'from-indigo-500 to-purple-500',
      skills: [
        'Amazon Bedrock',
        'Google Gemini Live API',
        'Google ADK',
        'WebRTC',
        'Groq Whisper',
        'Deepgram Live',
        'AssemblyAI',
        'AudioWorklet',
        'RAG & Guardrails',
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud, Serverless & DevOps',
      color: 'from-purple-500 to-pink-500',
      skills: [
        'AWS Serverless',
        'AWS Amplify',
        'AWS Lambda',
        'AWS Cognito',
        'Docker',
        'GitHub Actions CI/CD',
        'Terraform',
        'Google Cloud',
        'Linux / Nginx',
        'GitLab CI/CD',
      ],
    },
    {
      icon: Database,
      title: 'Databases & Storage',
      color: 'from-green-500 to-teal-500',
      skills: [
        'PostgreSQL',
        'Redis',
        'DynamoDB',
        'MySQL',
        'AWS RDS',
        'MinIO / S3',
        'MMKV (Offline-First)',
        'Database Optimization',
      ],
    },
    {
      icon: Code,
      title: 'Mobile Delivery & Integrations',
      color: 'from-yellow-500 to-amber-500',
      skills: [
        'Google Play Store',
        'Apple App Store',
        'iOS TestFlight',
        'HL7 / FHIR',
        'FCM / Notifee Push',
        'Payment Gateways',
        'OAuth / RBAC',
        'WhatsApp (OpenWA)',
        'Vitest / Automated QA',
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
              Full-stack web, mobile, desktop, serverless cloud, and real-time AI architecture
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
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full shadow-lg">
              <Smartphone className="w-5 h-5 shrink-0" />
              <p className="text-base md:text-lg font-semibold">
                End-to-end production shipping across Web, Desktop (Win/macOS) &amp; Mobile (Play Store, App Store &amp; TestFlight)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
