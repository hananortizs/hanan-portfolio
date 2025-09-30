import React from "react";

/**
 * Componente Button reutilizável
 *
 * @param {Object} props - Propriedades do componente
 * @param {React.ReactNode} props.children - Conteúdo do botão
 * @param {string} props.variant - Variante do botão ('primary', 'secondary', 'outline')
 * @param {React.ComponentType} props.icon - Ícone a ser exibido no botão
 * @param {Function} props.onClick - Função a ser executada ao clicar no botão
 * @param {string} props.className - Classes CSS adicionais
 * @param {string} props.type - Tipo do botão (button, submit, reset)
 * @returns {JSX.Element} Elemento JSX do botão
 */
const Button = ({
  children,
  variant = "primary",
  icon: Icon,
  onClick,
  className = "",
  type = "button",
  ...props
}) => {
  const baseStyle =
    "px-6 py-3 font-semibold rounded-lg transition duration-300 flex items-center justify-center space-x-2";
  let style = "";

  switch (variant) {
    case "primary":
      // Verde Esmeralda (Accent Color)
      style =
        "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/50";
      break;
    case "secondary":
      // Cinza Claro no Dark Mode
      style =
        "bg-gray-700 text-gray-50 hover:bg-gray-600 border border-gray-600";
      break;
    case "outline":
      style =
        "border border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white";
      break;
    default:
      style = "bg-gray-700 text-white hover:bg-gray-600";
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${style} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span>{children}</span>
    </button>
  );
};

export default Button;
