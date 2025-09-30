import React from "react";

/**
 * Componente PortfolioIcon - Ícone personalizado do portfólio
 * Representa integração de sistemas e mainframe com design moderno
 *
 * @param {Object} props - Propriedades do componente
 * @param {string} props.className - Classes CSS adicionais
 * @param {number} props.size - Tamanho do ícone (padrão: 64)
 * @returns {JSX.Element} Elemento JSX do ícone
 */
const PortfolioIcon = ({ className = "", size = 64, ...props }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Fundo Sutilmente Arredondado (Reforça o Dark Mode) */}
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#1F2937" />

      {/* Linha Central (Simboliza a Integração ou o Mainframe Central) - Cor Esmeralda */}
      <rect x="11" y="4" width="2" height="16" rx="0.5" fill="#34D399" />

      {/* Fluxo de Dados 1 (Setas de Entrada) */}
      <polyline
        points="15 6 12 9 9 6"
        stroke="#10B981"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Fluxo de Dados 2 (Setas de Saída) */}
      <polyline
        points="9 18 12 15 15 18"
        stroke="#10B981"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Mini-Blocos de Código (Representando Dados ou COBOL) */}
      <rect
        x="5"
        y="5"
        width="4"
        height="4"
        rx="1"
        fill="#10B981"
        opacity="0.6"
      />
      <rect
        x="15"
        y="15"
        width="4"
        height="4"
        rx="1"
        fill="#10B981"
        opacity="0.6"
      />

      {/* Borda Sutil */}
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4"
        stroke="#34D399"
        strokeWidth="0.5"
        opacity="0.5"
      />
    </svg>
  );
};

export default PortfolioIcon;
