import React from "react";
import { hardSkills } from "../../data/skillsData";

/**
 * Componente AboutSection - Seção sobre mim e habilidades
 *
 * @returns {JSX.Element} Elemento JSX da seção sobre
 */
const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 text-center">
          Minha Proposta de Valor
        </h2>

        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-lg text-gray-300 leading-relaxed">
            Desenvolvedor Mainframe e COBOL com cerca de 6 anos de experiência
            em sistemas bancários de larga escala. Atuo na análise e manutenção
            de programas batch e online, suporte à produção e resolução de
            incidentes críticos. Experiência com COBOL, JCL, CICS, DB2 e
            integração via APIs C# / .NET. Projetos paralelos em JavaScript,
            TypeScript e React, com interesse em automações Python e
            modernização de plataformas.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-emerald-400 mb-6 text-center">
          Hard Skills (Tecnologias)
        </h3>
        <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {hardSkills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gray-700 text-gray-50 text-sm font-medium rounded-full border border-emerald-500/50 shadow-md transition duration-300 hover:bg-emerald-500 hover:text-white cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
