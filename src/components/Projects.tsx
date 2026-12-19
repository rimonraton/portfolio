import { useState, useEffect } from 'react';
import { ExternalLink, Play, Brain, BookOpen, ShoppingCart, GraduationCap, Heart, Calendar, Video, Keyboard, Stethoscope, Car } from 'lucide-react';
import { supabase, type ProjectVideo } from '../lib/supabase';
import { VideoModal } from './VideoModal';

interface Project {
  icon: typeof Brain;
  title: string;
  description: string;
  technologies: string[];
  color: string;
  features: string[];
  url?: string;
  videoUrl?: string;
  videoType?: 'youtube' | 'vimeo' | 'direct';
  videoDescription?: string;
}

export function Projects() {
  const [projectVideos, setProjectVideos] = useState<ProjectVideo[]>([]);
  const [activeVideo, setActiveVideo] = useState<{
    url: string;
    type: 'youtube' | 'vimeo' | 'direct';
    title: string;
    description: string;
  } | null>(null);

  useEffect(() => {
    async function fetchVideos() {
      const { data } = await supabase
        .from('project_videos')
        .select('*')
        .order('created_at', { ascending: false });
      if (data) setProjectVideos(data);
    }
    fetchVideos();
  }, []);

  const projects: Project[] = [
    {
      icon: Brain,
      title: 'SereniMind',
      description:
        'Comprehensive behavioral health SaaS platform with advanced patient management, secure messaging, and AI-powered insights.',
      technologies: ['React', 'TypeScript', 'AWS Amplify', 'GraphQL', 'Lambda', 'Cognito', 'Bedrock'],
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Real-time patient monitoring',
        'Secure HIPAA-compliant messaging',
        'AI-driven analytics',
        'Multi-tenant architecture',
      ],
      url: 'https://assessment.serenimind.com/',
    },
    {
      icon: Heart,
      title: 'BSC Coalition',
      description:
        'Full-featured CMS website for a non-profit organization with content management, donation system, and member portal.',
      technologies: ['Laravel', 'MySQL', 'PayPal Integration', 'Bootstrap', 'PHP', 'CMS'],
      color: 'from-rose-500 to-pink-500',
      features: [
        'Custom CMS system',
        'PayPal payment integration',
        'Member management',
        'Content publishing',
      ],
      url: 'https://bsccoalition.org/',
    },
    {
      icon: BookOpen,
      title: 'Gyankosh',
      description:
        'Interactive quiz and learning platform with gamification features, supporting multiple subjects and adaptive learning paths.',
      technologies: ['Laravel', 'Vue.js', 'Flutter', 'Payment Gateway', 'SMS APIs', 'MySQL'],
      color: 'from-teal-500 to-cyan-500',
      features: [
        'Adaptive quiz engine',
        'Mobile app integration',
        'Progress tracking',
        'Payment integration',
      ],
      url: 'https://gyankosh.org/',
    },
    {
      icon: ShoppingCart,
      title: 'Food Delivery App',
      description:
        'Real-time food ordering system with live tracking, dynamic pricing, and seamless payment processing.',
      technologies: ['Laravel API', 'Vue.js SPA', 'Firebase', 'Google Maps', 'WebSockets'],
      color: 'from-green-500 to-teal-500',
      features: [
        'Real-time order tracking',
        'Multi-restaurant support',
        'Push notifications',
        'Route optimization',
      ],
      url: 'https://food.gyankosh.org/',
    },
    {
      icon: GraduationCap,
      title: 'Maharah Virtual Classroom',
      description:
        'Feature-rich e-learning platform with live classes, assignment management, and comprehensive reporting.',
      technologies: ['Laravel', 'MySQL', 'WebRTC', 'Redis', 'AWS S3'],
      color: 'from-orange-500 to-red-500',
      features: [
        'Live video sessions',
        'Assignment tracking',
        'Student analytics',
        'Content management',
      ],
      url: 'https://maharah.online/',
    },
    {
      icon: Calendar,
      title: 'Event Management System',
      description:
        'Automated event registration and bilingual certificate generation system supporting both English and Arabic.',
      technologies: ['Laravel', 'Vue.js', 'MySQL', 'PDF Generation'],
      color: 'from-amber-500 to-yellow-500',
      features: [
        'Bilingual certificates',
        'Automated registration',
        'Event scheduling',
        'Attendee management',
      ],
      url: 'https://salsabil.erendevu.net',
    },
    {
      icon: Video,
      title: 'eRendevu Meeting Platform',
      description:
        'Virtual meeting system with integrated chat, webcam, whiteboard, breakout rooms, and recording capabilities.',
      technologies: ['Laravel', 'WebRTC', 'MySQL', 'WebSockets'],
      color: 'from-sky-500 to-blue-600',
      features: [
        'Live video conferencing',
        'Interactive whiteboard',
        'Breakout rooms',
        'Session recording',
      ],
      url: 'https://erendevu.net',
    },
    {
      icon: Keyboard,
      title: 'Typing Simulator',
      description:
        'Multilingual typing practice platform with gamified progress tracking and social authentication.',
      technologies: ['Laravel', 'JavaScript', 'MySQL', 'OAuth'],
      color: 'from-emerald-500 to-green-500',
      features: [
        'Multiple language support',
        'Gamified learning',
        'Progress analytics',
        'Social login integration',
      ],
      url: 'https://typing.darcoltd.com',
    },
    {
      icon: Stethoscope,
      title: 'Triage Simulator',
      description:
        'Medical training simulator with interactive case studies, scoring system, and dual trainer/student roles.',
      technologies: ['Laravel', 'Vue.js', 'MySQL', 'Simulation Engine'],
      color: 'from-red-500 to-rose-500',
      features: [
        'Interactive case studies',
        'Automated scoring',
        'Role-based access',
        'Performance tracking',
      ],
      url: 'https://triage.gyankosh.org',
    },
    {
      icon: Car,
      title: 'CTMS - Car Parking System',
      description:
        'Car Token Management System with automated entry/exit tracking and comprehensive revenue reporting.',
      technologies: ['Laravel', 'MySQL', 'Bootstrap', 'Ajax'],
      color: 'from-slate-500 to-gray-600',
      features: [
        'Automated token management',
        'Entry/exit tracking',
        'Revenue reporting',
        'Real-time monitoring',
      ],
      url: 'https://ctms.sobujtraders.com/',
    },
  ];

  const enrichedProjects = projects.map(project => {
    const video = projectVideos.find(
      v => v.project_title.toLowerCase() === project.title.toLowerCase()
    );
    if (video) {
      return {
        ...project,
        videoUrl: video.video_url,
        videoType: video.video_type as 'youtube' | 'vimeo' | 'direct',
        videoDescription: video.description,
      };
    }
    return project;
  });

  return (
    <>
      <section id="projects" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Featured Projects
              </h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
              <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                Showcasing my best work in SaaS and web development
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {enrichedProjects.map((project, index) => {
                const Icon = project.icon;
                const hasVideo = !!project.videoUrl;
                return (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-200 dark:border-gray-600"
                  >
                    <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`p-4 rounded-xl bg-gradient-to-br ${project.color} shadow-lg group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex items-center gap-2">
                          {hasVideo && (
                            <button
                              onClick={() =>
                                setActiveVideo({
                                  url: project.videoUrl!,
                                  type: project.videoType!,
                                  title: project.title,
                                  description: project.videoDescription || project.description,
                                })
                              }
                              className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg transition-colors group/play"
                              aria-label="Watch video"
                            >
                              <Play className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </button>
                          )}
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                              aria-label="Visit project"
                            >
                              <ExternalLink className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        {project.title}
                        {hasVideo && (
                          <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-md text-xs font-medium align-middle">
                            <Play className="w-3 h-3" />
                            Video
                          </span>
                        )}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-400 mb-3">
                          Key Features:
                        </h4>
                        <ul className="space-y-2">
                          {project.features.map((feature, fIndex) => (
                            <li
                              key={fIndex}
                              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                            >
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Want to see more of my work?
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {activeVideo && (
        <VideoModal
          videoUrl={activeVideo.url}
          videoType={activeVideo.type}
          title={activeVideo.title}
          description={activeVideo.description}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}
