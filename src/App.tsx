/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/zen/Header';
import { Hero } from './components/zen/Hero';
import { About } from './components/zen/About';
import { Expertise } from './components/zen/Expertise';
import { Work } from './components/zen/Work';
import { Experience } from './components/zen/Experience';
import { TerminalSection } from './components/zen/TerminalSection';
import { Contact } from './components/zen/Contact';
import { ProjectDetailDrawer } from './components/ProjectDetailDrawer';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Expertise />
        <Work onOpen={setSelectedProject} />
        <Experience />
        <TerminalSection />
      </main>
      <Contact />

      <AnimatePresence>
        {selectedProject && <ProjectDetailDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </div>
  );
}
