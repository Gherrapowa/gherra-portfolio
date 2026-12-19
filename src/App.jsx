import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import WebcamRemotaPage from './pages/WebcamRemotaPage.jsx';
import { useRoute } from './hooks/useRoute.js';
import { projects } from './data/projects.js';

export default function App() {
  const { route, navigate } = useRoute();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeProject =
    route.page === 'project'
      ? projects.find((project) => project.id === route.projectId) || null
      : null;

  const isWebcamRemota = activeProject?.customPage === 'webcam-remota';
  const progressColor = activeProject?.theme?.accent || '#161614';

  useEffect(() => {
    if (isWebcamRemota) {
      document.title = 'Webcam Remota — controlla la webcam del PC dal telefono';
    } else if (activeProject) {
      document.title = `${activeProject.title} — Gherra Portfolio`;
    } else {
      document.title = 'Gherra Portfolio — Progetti & Vibe Coding';
    }
  }, [isWebcamRemota, activeProject]);

  return (
    <>
      <ScrollProgress color={progressColor} />
      <Header
        totalProjects={projects.length}
        onNavigate={navigate}
        isDarkPage={isWebcamRemota}
      />

      <main key={route.pathname} className="route-transition">
        {route.page === 'home' && (
          <HomePage
            projects={projects}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onNavigate={navigate}
          />
        )}

        {route.page === 'project' && isWebcamRemota && (
          <WebcamRemotaPage
            project={activeProject}
            allProjects={projects}
            onNavigate={navigate}
          />
        )}

        {route.page === 'project' && activeProject && !isWebcamRemota && (
          <ProjectDetailPage
            project={activeProject}
            allProjects={projects}
            onNavigate={navigate}
          />
        )}

        {route.page === 'project' && !activeProject && (
          <section className="not-found-section">
            <div className="container">
              <div className="empty-state">
                <h3>Progetto non trovato</h3>
                <p>Il link potrebbe essere cambiato oppure il progetto non è più presente.</p>
                <a
                  href="/"
                  className="btn-dark"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate('/');
                  }}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Torna alla galleria</span>
                </a>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer isDarkPage={isWebcamRemota} />
    </>
  );
}
