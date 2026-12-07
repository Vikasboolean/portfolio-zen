export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  imageUrl: string;
  category: 'web' | 'realtime' | 'multimedia';
  techStack: string[];
  challenges: string;
  solutions: string;
  role: string;
  duration: string;
  architecture: {
    inputs: string[];
    process: string[];
    outputs: string[];
  };
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  role: string;
  description: string;
  highlight: string;
}

export interface Feedback {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface TerminalLog {
  id: string;
  command: string;
  output: string;
  type: 'input' | 'output' | 'error';
}
