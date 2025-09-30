import React, { useState, forwardRef } from "react";
import { Check, Send } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { personalData } from "../../data/personalData";

/**
 * Componente ContactSection - Seção de contato/CTA final
 *
 * @param {Object} props - Propriedades do componente
 * @param {React.Ref} ref - Referência para o elemento da seção
 * @returns {JSX.Element} Elemento JSX da seção de contato
 */
const ContactSection = forwardRef((props, ref) => {
  const [isSent, setIsSent] = useState(false);

  /**
   * Função para tratar o envio do formulário usando a técnica mailto
   *
   * @param {Event} e - Evento do formulário
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;
    const cvRequest = e.target["request-cv"].checked;

    // Proteção: E-mail não exposto como 'href' direto.
    const targetEmail = personalData.email;

    // Construção do Assunto e Corpo da Mensagem
    const subject = cvRequest
      ? `[PORTFÓLIO] Proposta de Contato e Solicitação de CV`
      : `[PORTFÓLIO] Proposta de Contato de ${name}`;

    let body = `Mensagem de: ${name} (${email})\n\n`;
    body += `Corpo da Mensagem (Máx 150 caracteres):\n"${message}"\n\n`;
    body += cvRequest
      ? `SOLICITAÇÃO: O recrutador/contato marcou o interesse em receber o CV completo.`
      : `SOLICITAÇÃO: Nenhuma solicitação específica de CV.`;

    // Abre o cliente de e-mail do usuário com os dados preenchidos
    const mailtoLink = `mailto:${targetEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    // Simula o envio de sucesso APÓS a tentativa de abrir o cliente de e-mail
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section ref={ref} id="contact" className="py-20 bg-gray-950">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 text-center">
          Vamos Construir Algo Incrível Juntos?
        </h2>
        <p className="text-lg text-gray-400 mb-10 text-center">
          Busco oportunidades desafiadoras em arquitetura de sistemas e
          Back-end. Envie uma mensagem e vamos conversar!
        </p>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Status de Envio */}
            {isSent && (
              <div className="bg-emerald-900/50 border border-emerald-500 text-emerald-300 p-4 rounded-lg flex items-center">
                <Check className="w-5 h-5 mr-2" />
                Sua mensagem está sendo preparada! Verifique seu cliente de
                e-mail.
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Nome
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-emerald-500 focus:border-emerald-500 transition duration-300"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-emerald-500 focus:border-emerald-500 transition duration-300"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Mensagem (Máx. 150 caracteres)
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                maxLength={150}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-emerald-500 focus:border-emerald-500 transition duration-300"
              ></textarea>
              <p className="text-xs text-gray-500 mt-1 text-right">
                150 caracteres restantes (máx.)
              </p>
            </div>

            {/* Checkbox de Solicitação de CV */}
            <div className="flex items-center">
              <input
                id="request-cv"
                name="request-cv"
                type="checkbox"
                className="h-4 w-4 text-emerald-500 bg-gray-700 border-gray-600 rounded focus:ring-emerald-500"
              />
              <label
                htmlFor="request-cv"
                className="ml-3 text-sm text-gray-300"
              >
                <strong>
                  Tenho interesse em receber o CV completo (com dados pessoais).
                </strong>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              icon={Send}
              className="w-full mt-4"
            >
              Enviar Mensagem
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
});

ContactSection.displayName = "ContactSection";

export default ContactSection;
