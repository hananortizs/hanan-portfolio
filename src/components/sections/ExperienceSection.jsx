import React from "react";
import { Briefcase, BookOpen } from "lucide-react";
import { experienceData } from "../../data/experienceData";
import { educationData } from "../../data/educationData";

/**
 * Componente ExperienceSection - Seção de experiência e formação
 *
 * @returns {JSX.Element} Elemento JSX da seção de experiência
 */
const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-gray-900 border-b border-gray-800"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 text-center">
          Trajetória Profissional
        </h2>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Experiência */}
          <div className="relative">
            <h3 className="text-2xl font-bold text-emerald-400 mb-6 flex items-center">
              <Briefcase className="w-6 h-6 mr-2" />
              Experiência
            </h3>
            <div className="border-l-4 border-gray-700 ml-3 pl-8 space-y-8">
              {experienceData.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-5 top-1 border-4 border-gray-900"></div>
                  <h4 className="text-xl font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-emerald-300">
                    {item.company}
                  </p>
                  <p className="text-xs text-gray-500 mb-2">{item.period}</p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Formação */}
          <div className="relative pt-8">
            <h3 className="text-2xl font-bold text-emerald-400 mb-6 flex items-center">
              <BookOpen className="w-6 h-6 mr-2" />
              Formação
            </h3>
            <div className="border-l-4 border-gray-700 ml-3 pl-8 space-y-6">
              {educationData.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-5 top-1 border-4 border-gray-900"></div>
                  <h4 className="text-lg font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-emerald-300">
                    {item.institution}
                  </p>
                  <p className="text-xs text-gray-500">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
