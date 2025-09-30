import React from "react";

/**
 * Componente Card reutilizável
 *
 * @param {Object} props - Propriedades do componente
 * @param {React.ReactNode} props.children - Conteúdo do card
 * @param {string} props.className - Classes CSS adicionais
 * @returns {JSX.Element} Elemento JSX do card
 */
const Card = ({ children, className = "", ...props }) => (
  <div
    className={`bg-gray-800 border border-gray-700 rounded-xl p-6 transition duration-300 hover:border-emerald-500 shadow-2xl ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Card;
