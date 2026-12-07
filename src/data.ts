import { Project, Milestone, Feedback } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'reel-room',
    title: 'Reel Room',
    role: 'Lead Software Engineer',
    duration: '6 Months',
    category: 'realtime',
    description: 'Ultra-low latency watch-party app designed for seamless multi-user synchronization.',
    detailedDescription: 'An advanced, real-time multimedia watch-party platform engineered to bring people together over synchronized video and audio. Built with custom WebRTC peer connections and real-time WebSocket state distribution to guarantee frame-perfect synchronization across unlimited clients. Includes integrated canvas co-drawing, spatial audio, and high-fidelity chat pipelines.',
    imageUrl: '/images/reel-room.png',
    techStack: ['React.js', 'TypeScript', 'WebRTC', 'Socket.io', 'Node.js', 'Express', 'Tailwind CSS', 'HTML5 Canvas'],
    challenges: 'Achieving tight synchronization under unstable network connections where packet loss can drift video playback, causing a disjointed watch-party experience.',
    solutions: 'Implemented a custom delta-time playback coordinator that checks server-authoritative timestamps, performing micro-skips and dynamic playback-rate adjustments instead of jarring player pauses.',
    architecture: {
      inputs: ['WebSocket room state events', 'User interactive synchronization triggers', 'Video playback play/pause coordination commands'],
      process: ['Delta-time playback synchronization algorithm', 'Peer-to-peer WebRTC spatial audio mixing', 'Real-time peer drawing updates mapping'],
      outputs: ['Synchronized 4K multi-client video playback', 'Spatialized multi-user voice mix', 'Co-presence responsive drawing canvas render']
    }
  },
  {
    id: 'multi-stream',
    title: 'Multi-Stream Player',
    role: 'Frontend Architect',
    duration: '4 Months',
    category: 'multimedia',
    description: 'Simultaneous streaming dashboard featuring dynamic layouts and custom resource recycling.',
    detailedDescription: 'A professional monitoring and streaming dashboard that allows creators, broadcasters, and power-users to monitor, view, and interact with multiple live streams simultaneously. Supports custom grid ratios, volume mapping, canvas picture-in-picture, and persistent channel grouping configurations.',
    imageUrl: '/images/multi-stream.png',
    techStack: ['React.js', 'Tailwind CSS', 'HLS.js', 'HTML5 Video API', 'Web Audio API', 'IndexedDB'],
    challenges: 'Rendering multiple 1080p live streams simultaneously can quickly saturate CPU and GPU resources, leading to browser frame drops and tab crashes.',
    solutions: 'Developed a dynamic resource recycler that unloads off-screen stream players, downgrades hidden streams to audio-only, and reuses underlying HTML5 video elements.',
    architecture: {
      inputs: ['HLS / DASH multi-format stream URLs', 'Volume levels per audio channel', 'Interactive grid position controls'],
      process: ['Memory-efficient HTML5 video player recycler', 'Web Audio API gain-node mixer', 'Dynamic grid placement calculator'],
      outputs: ['Highly responsive layout of active live video feeds', 'Focused master-mixed audio feed', 'Stream health and metadata diagnostics dashboard']
    }
  },
  {
    id: 'chat-box',
    title: 'Chat Box',
    role: 'Full-Stack Developer',
    duration: '5 Months',
    category: 'web',
    description: 'Real-time communication app built with custom responsive state managers and durable offline syncing.',
    detailedDescription: 'An enterprise-grade messaging client designed for instant collaboration, team channels, and direct threads. Employs a custom reactive event broker and client-side message state syncing with high-performance virtual scrolling to support lists of over 100,000 active messages with zero frame drop.',
    imageUrl: '/images/chat-box.png',
    techStack: ['React.js', 'TypeScript', 'Node.js', 'GraphQL', 'Tailwind CSS', 'PouchDB / CouchDB', 'motion'],
    challenges: 'Ensuring instant chat UI responsiveness and background sync recovery when a client goes offline and then re-establishes a network connection.',
    solutions: 'Configured an offline-first state machine with an optimistic updates transaction log. Conflicts are automatically resolved on recovery using deterministic vector clocks.',
    architecture: {
      inputs: ['User keyboard input messages', 'Optimistic event dispatches', 'Network connectivity status updates'],
      process: ['Conflict-free Replicated Data Type (CRDT) sync engine', 'Local text indexing and layout cache', 'Fuzzy contact/message search'],
      outputs: ['Immediate optimistic UI update', 'Synchronized cross-device secure storage sync', 'Intelligent push notification alerts']
    }
  }
];

export const MILESTONES: Milestone[] = [
  {
    id: 'milestone-1',
    year: '2024',
    title: 'Principal Engineer',
    role: 'StreamFlow Inc.',
    description: 'Led streaming infrastructure redesign and migrated to dynamic container orchestration. Managed real-time data pipelines and WebRTC signaling gateways.',
    highlight: 'Reduced cloud streaming infrastructure costs by 35% while maintaining 99.99% availability for 2.5M+ concurrent streams.'
  },
  {
    id: 'milestone-2',
    year: '2022',
    title: 'Senior WebRTC Specialist',
    role: 'Nexus Corp',
    description: 'Architected high-density, multi-party collaborative canvas solutions. Developed an adaptive bitrate allocation engine for group meetings.',
    highlight: 'Optimized real-time network streams, lowering latency by 60ms globally and resolving packet-loss drift on low-end mobile devices.'
  },
  {
    id: 'milestone-3',
    year: '2020',
    title: 'Full Stack Engineer',
    role: 'CloudLabs Inc.',
    description: 'Engineered high-concurrency WebSocket clusters and message broker queues. Developed customized state synchronization services for dashboard web applications.',
    highlight: 'Successfully scale-tested a real-time notification engine supporting over 50,000 requests per second at peak loads.'
  }
];

export const FEEDBACKS: Feedback[] = [
  {
    id: 'feedback-1',
    name: 'Sarah Jenkins',
    role: 'VP of Product',
    company: 'StreamFlow Inc.',
    avatar: 'SJ',
    quote: 'Vikas possesses a rare capability to bridge complex real-time architecture with clean, highly responsive user experience. His contributions to our core streaming engine saved us months of engineering effort and improved frame stability.'
  },
  {
    id: 'feedback-2',
    name: 'David Chen',
    role: 'Tech Lead',
    company: 'Nexus Corp',
    avatar: 'DC',
    quote: 'His discipline regarding clean architecture, sharp code boundaries, and rigorous performance profiling is unparalleled. Under his guidance, our WebRTC stream drop-off rates plummeted.'
  }
];

export interface Competency {
  id: string;
  name: string;
  percentage: number;
  tools: string;
  icon: 'layout' | 'radio' | 'server' | 'gauge';
}

export const COMPETENCIES: Competency[] = [
  {
    id: 'frontend',
    name: 'Frontend Architecture',
    percentage: 95,
    tools: 'React 18/19, TypeScript, Vite, Webpack, Tailwind CSS, State managers (Redux/Zustand), Modular Design tokens.',
    icon: 'layout',
  },
  {
    id: 'webrtc',
    name: 'Scalable WebRTC Systems',
    percentage: 88,
    tools: 'RTCPeerConnection, STUN/TURN server configuration, SDP handshake optimization, SFU/MCU media gateways, Peer coordination.',
    icon: 'radio',
  },
  {
    id: 'apis',
    name: 'API Design & Backend Sync',
    percentage: 90,
    tools: 'Node.js, Express, WebSocket protocol, Socket.io, GraphQL subscriptions, RESTful contracts, offline optimistic replication.',
    icon: 'server',
  },
  {
    id: 'performance',
    name: 'Real-time Performance Tuning',
    percentage: 92,
    tools: 'Chrome DevTools profiling, memory heap monitoring, element recycling, layout thrashing resolution, requestAnimationFrame.',
    icon: 'gauge',
  },
];

export const SKILLS: string[] = [
  'React.js', 'TypeScript', 'WebRTC', 'WebSockets', 'Node.js & Express', 'MongoDB / SQL',
  'Socket.io', 'GraphQL', 'Tailwind CSS', 'HLS.js', 'Web Audio API', 'HTML5 Canvas',
  'IndexedDB', 'PouchDB / CouchDB', 'CRDT sync', 'STUN / TURN', 'SFU media gateways',
  'Performance profiling', 'Offline-first apps', 'Vite', 'Zustand / Redux', 'REST APIs',
];

export const HERO_IMAGES: string[] = [
  '/images/hero-workspace.png',
  PROJECTS[0].imageUrl,
  PROJECTS[1].imageUrl,
];

export const CONTACT = {
  email: 'mvikas40020@gmail.com',
  location: 'Delhi, India',
  timezone: 'UTC +5:30 (IST)',
  github: 'https://github.com/Vikasboolean',
};
