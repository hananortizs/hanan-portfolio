import React, { useRef } from "react";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ContactSection from "./components/sections/ContactSection";
import PortfolioIcon from "./components/ui/PortfolioIcon";

/**
 * Componente principal da aplicação
 * Gerencia a navegação entre seções e renderiza todas as seções do portfólio
 *
 * @returns {JSX.Element} Elemento JSX principal da aplicação
 */
function App() {
  const contactRef = useRef(null);

  /**
   * Função para rolar para a seção de contato
   */
  const scrollToContact = () => {
    if (contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  /**
   * Função para rolar para a seção de projetos
   */
  const scrollToProjects = () => {
    const projectsElement = document.getElementById("projects");
    if (projectsElement) {
      projectsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <HeroSection
        onScrollToProjects={scrollToProjects}
        onScrollToContact={scrollToContact}
      />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection ref={contactRef} />

      {/* Footer simples */}
      <footer className="py-6 text-center text-gray-500 text-sm bg-gray-900 border-t border-gray-800">
        <div className="flex items-center justify-center space-x-3 mb-2">
          <PortfolioIcon size={24} className="opacity-70" />
          <span>&copy; {new Date().getFullYear()} Hanan Del Chiaro</span>
        </div>
        <p className="text-xs opacity-70">
          Desenvolvido com React, TypeScript e Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
