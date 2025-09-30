import React from "react";
import { ChevronRight, Code, Github } from "lucide-react";
import Card from "../ui/Card";
import { projectsData } from "../../data/projectsData";

/**
 * Componente ProjectsSection - Seção de projetos de destaque
 *
 * @returns {JSX.Element} Elemento JSX da seção de projetos
 */
const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gray-950 border-b border-gray-800"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 text-center">
          Projetos de Destaque
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <Card key={index} className="flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>

                <div className="p-3 bg-gray-900 border border-emerald-500/20 rounded-lg mb-4">
                  <p className="font-semibold text-emerald-400 text-sm flex items-center mb-1">
                    <ChevronRight className="w-4 h-4 mr-1" />
                    Decisão Técnica Chave
                  </p>
                  <p className="text-gray-300 text-sm italic">
                    {project.highlight}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techs.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs px-3 py-1 bg-gray-700 text-emerald-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-3 mt-4">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg transition duration-300 flex items-center space-x-1"
                >
                  <Code className="w-4 h-4" />
                  <span>Demo</span>
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-gray-200 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition duration-300 flex items-center space-x-1"
                >
                  <Github className="w-4 h-4" />
                  <span>Repo</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
