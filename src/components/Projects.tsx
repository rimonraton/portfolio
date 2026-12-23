import { useState, useEffect } from 'react';
import {
  ExternalLink,
  Play,
  Brain,
  BookOpen,
  ShoppingCart,
  GraduationCap,
  Heart,
  Calendar,
  Video,
  Keyboard,
  Stethoscope,
  Car,
  HeartPulse,
  AudioLines,
  Lock,
  Sparkles,
  FileText,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { supabase, type ProjectVideo } from '../lib/supabase';
import { VideoModal } from './VideoModal';

interface Project {
  icon: typeof Brain;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  color: string;
  features: string[];
  metrics?: string[];
  featured?: boolean;
  statusLabel?: string;
  accessLabel?: string;
  url?: string;
  urlLabel?: string;
  videoMatchKeys?: string[];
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
      icon: HeartPulse,
      title: 'Enterprise Hospital Management System (HMS)',
      subtitle: 'Multi-Service Clinical Operations, AI Voice Copilot & Plugin Architecture',
      description:
        'Full-stack, multi-service, plugin-based HMS built with NestJS 11, React 19, Ant Design 6, PostgreSQL 16, Redis 7, Python FastAPI, Docker Compose, and GitHub Actions CI matrix builds.',
      technologies: [
        'NestJS',
        'React 19',
        'TypeScript',
        'PostgreSQL',
        'Redis',
        'FastAPI',
        'Gemini Live API',
        'Google ADK',
        'Three.js',
        'Docker',
      ],
      color: 'from-emerald-600 to-teal-500',
      featured: true,
      statusLabel: 'Case Study',
      accessLabel: 'Enterprise · Private Source',
      url: 'https://hms.darcoltd.com',
      urlLabel: 'Live System',
      metrics: [
        '602 Backend TS Files',
        '75 REST Controllers',
        '148 TypeORM Entities',
        '193 Frontend TS/TSX Modules',
        '9 Dynamic Plugins',
      ],
      features: [
        '9 dynamic plugins: billing, biometric, HR, lab, payroll, pharmacy, pricing, radiology, and smart-rx',
        'Zero-footprint pluggable IPD/ADT & Emergency (ER) modules with Redis runtime kill switches',
        'Real-time AI voice helpdesk & clinical copilot microservice (FastAPI + Google Gemini Live API + Google ADK) with PHI redaction',
        'Facial biometric & NID OCR microservice powered by dlib, Tesseract, Redis, and MinIO',
        'Manchester Triage Scale (P1–P5), NEWS2/PEWS scoring, and HL7/FHIR ADT events',
        'Interactive 3D anatomy viewer (Three.js), Smart Rx with DDI checks, WhatsApp integration (OpenWA), and runtime UI label customization engine',
      ],
      videoMatchKeys: [
        'enterprise hospital management system (hms)',
        'enterprise hospital management system',
        'hms',
      ],
    },
    {
      icon: Brain,
      title: 'SERENIMiND — Full-Stack Web, Mobile & AI Voice Platform',
      subtitle: 'Behavioral Health & Addiction Recovery SaaS · Web/PWA + iOS & Android',
      description:
        'End-to-end behavioral health & addiction recovery SaaS spanning a 4-role clinical web/PWA portal (System Admin, Clinic Admin, Clinician, Patient), an offline-first React Native (Expo SDK 58) iOS & Android companion app (currently on iOS TestFlight v21), and an AWS Amplify serverless backend (15 Lambda functions, AppSync GraphQL, DynamoDB, Cognito RBAC).',
      technologies: [
        'React 19',
        'React Native',
        'Expo',
        'TypeScript',
        'AWS Amplify',
        'AppSync',
        'GraphQL',
        'Lambda',
        'Amazon Bedrock',
        'WebRTC',
        'PWA',
      ],
      color: 'from-blue-600 to-cyan-500',
      featured: true,
      statusLabel: 'iOS TestFlight v21',
      accessLabel: 'Web/PWA · iOS & Android',
      url: 'https://serenimind.com',
      urlLabel: 'Live Platform',
      metrics: [
        '309 Web TS/TSX Files',
        '79 Mobile/Voice TS/TSX Files',
        '15 AWS Lambda Functions',
        '4 Clinical Roles',
        '7 AI Voice Tool Calls',
      ],
      features: [
        'Full-duplex conversational AI Voice Check-in built with react-native-webrtc, AWS KVS TURN signaling, and Amazon Bedrock Nova 2.5 Sonic with 7 structured clinical tool calls, barge-in handling, and Bedrock Guardrails',
        'Deterministic clinical review rules engine feeding verified metrics into Amazon Bedrock (Claude) for clinical summaries, versioned notes, and PDF export',
        '4-role clinical web/PWA portal (System Admin, Clinic Admin, Clinician, Patient) on AppSync GraphQL, DynamoDB, and Cognito RBAC',
        'Offline-first mobile architecture (MMKV + NetInfo sync queue), Face ID/biometric lock, and FCM/Notifee push notifications',
        'Public streaming RAG AI Knowledge Hub for behavioral health and recovery guidance',
      ],
      videoMatchKeys: [
        'serenimind',
        'serenimind — full-stack web, mobile & ai voice platform',
      ],
    },
    {
      icon: AudioLines,
      title: 'EchoType — Cross-Platform Bilingual AI Voice Dictation Desktop App',
      subtitle: 'Bangla · English · Banglish Code-Switching & Live Corporate Translation',
      description:
        'Wispr Flow-inspired cross-platform desktop AI voice dictation app for bilingual Bangla, English, mixed Banglish code-switching, and live Bangla-to-English corporate translation inside any desktop app without stealing window focus or overwriting the clipboard.',
      technologies: [
        'Electron',
        'React 19',
        'TypeScript',
        'Tailwind CSS',
        'Gemini Live API',
        'Groq Whisper',
        'Deepgram',
        'AssemblyAI',
        'AudioWorklet',
        'Vitest',
      ],
      color: 'from-indigo-600 to-purple-500',
      featured: true,
      statusLabel: 'v0.1.0 · Win .exe & macOS .dmg',
      accessLabel: 'Private · Office Desktop App',
      metrics: [
        '15,500+ Lines · 50 Files',
        '4-Provider AI Failover',
        '127 Passing Vitest Tests (12 Suites)',
        '16kHz PCM · 512KB Ring Buffer',
      ],
      features: [
        '4-provider AI failover engine (Google Gemini Live, Groq Whisper, Deepgram Live, AssemblyAI) with Gemini multi-key rotation and WAV failover',
        'Zero-leak BYOK key storage encrypted via Electron safeStorage strictly inside the Main Process',
        'Zero-clip 16kHz PCM AudioWorklet capture with 512KB FIFO ring buffer, native OS Hold-to-Talk/Hybrid hotkeys (uiohook-napi), and non-focus-stealing draggable floating waveform pill',
        'Multi-format clipboard-safe Unicode auto-paste via Win32 SendInput C# P/Invoke worker & macOS Apple Events',
        '4-tab productivity dashboard (History, Custom Dictionary, Unicode-safe Voice Snippets, Settings) backed by 127 passing Vitest tests across 12 suites',
      ],
      videoMatchKeys: [
        'echotype',
        'echotype — cross-platform bilingual ai voice dictation desktop app',
      ],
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
    const matchKeys = [
      project.title.toLowerCase(),
      ...(project.videoMatchKeys || []).map(k => k.toLowerCase()),
    ];
    const video = projectVideos.find(v =>
      matchKeys.includes(v.project_title.toLowerCase())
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

  const featuredProjects = enrichedProjects.filter(p => p.featured);
  const additionalProjects = enrichedProjects.filter(p => !p.featured);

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
                Flagship enterprise, AI voice, mobile, desktop, and cloud-native engineering systems
              </p>
            </div>

            <div className="space-y-8 mb-16">
              {featuredProjects.map((project, index) => {
                const Icon = project.icon;
                const hasVideo = !!project.videoUrl;
                const isDesktopOnly = !project.url;

                return (
                  <div
                    key={project.title}
                    className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700/90 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-600"
                  >
                    <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

                    <div className="p-8">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-4 rounded-xl bg-gradient-to-br ${project.color} shadow-lg shrink-0 group-hover:scale-105 transition-transform`}
                          >
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                                <Sparkles className="w-3 h-3" />
                                Featured #{index + 1}
                              </span>
                              {project.accessLabel && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-gray-200 dark:bg-gray-900/70 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium">
                                  {isDesktopOnly ? (
                                    <Monitor className="w-3 h-3" />
                                  ) : project.accessLabel.includes('Private') ? (
                                    <Lock className="w-3 h-3" />
                                  ) : (
                                    <Smartphone className="w-3 h-3" />
                                  )}
                                  {project.accessLabel}
                                </span>
                              )}
                              {project.statusLabel && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium">
                                  {project.statusLabel === 'Case Study' && (
                                    <FileText className="w-3 h-3" />
                                  )}
                                  {project.statusLabel}
                                </span>
                              )}
                              {hasVideo && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
                                  <Play className="w-3 h-3" />
                                  Demo Video
                                </span>
                              )}
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                              {project.title}
                            </h3>
                            {project.subtitle && (
                              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">
                                {project.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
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
                              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/40 dark:hover:bg-blue-900/70 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-semibold transition-colors"
                              aria-label={`Watch ${project.title} demo video`}
                            >
                              <Play className="w-4 h-4" />
                              Watch Demo
                            </button>
                          )}
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
                              aria-label={`Visit ${project.title}`}
                            >
                              <span>{project.urlLabel || 'Live System'}</span>
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="text-gray-700 dark:text-gray-200 mb-6 leading-relaxed text-base">
                        {project.description}
                      </p>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.metrics.map((metric, mIndex) => (
                            <span
                              key={mIndex}
                              className="px-3 py-1.5 bg-white dark:bg-gray-900/80 text-gray-800 dark:text-gray-200 rounded-lg text-xs font-semibold border border-gray-200 dark:border-gray-600 shadow-sm"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-300 uppercase tracking-wide mb-3">
                          Architecture &amp; Verified Highlights
                        </h4>
                        <ul className="grid md:grid-cols-2 gap-x-6 gap-y-2.5">
                          {project.features.map((feature, fIndex) => (
                            <li
                              key={fIndex}
                              className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                            >
                              <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 shrink-0"></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-600/70">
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

            <div className="mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center mb-3">
                More Production Projects
              </h3>
              <p className="text-center text-gray-600 dark:text-gray-400">
                Additional SaaS, e-learning, real-time web, and business platforms delivered across industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {additionalProjects.map((project, index) => {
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
