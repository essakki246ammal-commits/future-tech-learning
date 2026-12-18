/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomeView } from './views/HomeView';
import { ExploreSkillsView } from './views/ExploreSkillsView';
import { SkillDetailView } from './views/SkillDetailView';
import { RoadmapsView } from './views/RoadmapsView';
import { ProjectsView } from './views/ProjectsView';
import { CareersView } from './views/CareersView';
import { DashboardView } from './views/DashboardView';
import { CertificatesView } from './views/CertificatesView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';

const AppShell: React.FC = () => {
  const { activePage } = usePlatform();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomeView />;
      case 'skills':
        return <ExploreSkillsView />;
      case 'skill-detail':
        return <SkillDetailView />;
      case 'roadmaps':
        return <RoadmapsView />;
      case 'projects':
        return <ProjectsView />;
      case 'careers':
        return <CareersView />;
      case 'dashboard':
        return <DashboardView />;
      case 'certificates':
        return <CertificatesView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#060B19] text-slate-100">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <PlatformProvider>
      <AppShell />
    </PlatformProvider>
  );
}
