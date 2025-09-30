import React from "react";
import { Code, FileText, Linkedin, Github } from "lucide-react";
import Button from "../ui/Button";
import PortfolioIcon from "../ui/PortfolioIcon";
import { personalData } from "../../data/personalData";

/**
 * Componente HeroSection - Seção principal do portfólio
 *
 * @param {Object} props - Propriedades do componente
 * @param {Function} props.onScrollToProjects - Função para rolar até a seção de projetos
 * @param {Function} props.onScrollToContact - Função para rolar até a seção de contato
 * @returns {JSX.Element} Elemento JSX da seção hero
 */
const HeroSection = ({ onScrollToProjects, onScrollToContact }) => {
  return (
    <header className="relative py-24 md:py-32 overflow-hidden bg-gray-900 border-b border-gray-800">
      {/* Efeito de grade sutil e brilho (High-Tech Design) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDE2IDE2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSIwIiB4Mj0iMCIgeTE9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlNWU1ZTUgIiBzdG9wLW9wYWNpdHk9IjAuMSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U1ZTVlNSA7IiBzdG9wLW9wYWNpdHk9IjAuMSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoeSBmaWxsPSJ1cmwoI2EpIiBkPSJNMCAwSDVWMUgyVjVIMVYwWiBNOSA0VjBINjEwVjZIMTJWMTBIMTBWMjBIODgVMTZIMTZWMjBaIE0xMCAxNlYxMkg2VjEwSDFWNkw2IDJWMlYzVjFWMmg0VjRoNlYzVjFWNFYyVjFINlY1SDJWMTFIMFY2VjE2VjBWMjAiLz48L3N2Zz4=')] opacity-5"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Ícone Personalizado */}
        <div className="flex justify-center mb-6">
          <PortfolioIcon
            size={80}
            className="opacity-90 hover:opacity-100 transition-opacity duration-300"
          />
        </div>

        <p className="text-xl text-emerald-400 font-medium mb-3">
          Olá, eu sou {personalData.name}
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
          {personalData.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          Com foco em <strong>{personalData.subtitle}</strong>, transformando
          desafios técnicos em soluções escaláveis e eficientes.
        </p>
        <div className="flex justify-center flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="primary" icon={Code} onClick={onScrollToProjects}>
            Ver Projetos
          </Button>
          <Button
            variant="secondary"
            icon={FileText}
            onClick={onScrollToContact}
          >
            Solicitar CV/Contato
          </Button>
        </div>

        {/* Ícones de Redes */}
        <div className="mt-8 flex justify-center space-x-6">
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-emerald-500 transition duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-emerald-500 transition duration-300"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
