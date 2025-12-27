import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';

export default function Chat() {
  const [selectedOption, setSelectedOption] = useState(null);

  const faq = [
    {
      id: 1,
      pergunta: 'Qual extintor devo usar?',
      resposta: 'Depende do tipo de incêndio:\n• Classe A (sólidos): Extintor de Água ou Pó ABC\n• Classe B (líquidos): Pó Químico ou CO2\n• Classe C (elétricos): CO2 ou Pó Químico\n\nSe tiver dúvidas, nossa equipe pode fazer uma avaliação gratuita!'
    },
    {
      id: 2,
      pergunta: 'Quando fazer a recarga?',
      resposta: 'A recarga deve ser feita:\n• Anualmente (obrigatório por lei)\n• Após qualquer uso, mesmo parcial\n• Se o manômetro indicar perda de pressão\n\nMantenha seu equipamento sempre em dia!'
    },
    {
      id: 3,
      pergunta: 'Quanto custa a manutenção?',
      resposta: 'O valor varia conforme o tipo e quantidade de extintores. Entre em contato pelo WhatsApp para receber um orçamento personalizado sem compromisso!'
    },
    {
      id: 4,
      pergunta: 'Como usar um extintor?',
      resposta: 'Siga o P.A.S.S:\n\nP - Puxe o pino de segurança\nA - Aponte para a base do fogo\nS - Segure o gatilho\nS - Siga em movimentos de varredura\n\nImportante: Mantenha distância segura e sempre fique entre o fogo e a saída!'
    },
    {
      id: 5,
      pergunta: 'Vocês fazem instalação?',
      resposta: 'Sim! Oferecemos serviço completo de instalação com:\n• Avaliação técnica do local\n• Definição dos pontos ideais\n• Instalação seguindo normas\n• Sinalização adequada\n\nEntre em contato para agendar!'
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá, vim pelo chat do site e preciso de atendimento.');
    window.open(`https://wa.me/5581988658323?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to={createPageUrl('Home')}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>

        <Card>
          <CardContent className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-black text-gray-900 mb-2">
                Como Podemos <span className="text-red-600">Ajudar?</span>
              </h1>
              <p className="text-gray-600">
                Escolha uma pergunta ou fale diretamente com nossa equipe
              </p>
            </div>

            {/* FAQ Buttons */}
            {!selectedOption && (
              <div className="space-y-3 mb-8">
                {faq.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedOption(item)}
                    className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-transparent hover:border-blue-600"
                  >
                    <p className="font-semibold text-gray-900">{item.pergunta}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Resposta */}
            {selectedOption && (
              <div className="mb-8">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg mb-4">
                  <h3 className="font-bold text-blue-900 mb-3 text-lg">
                    {selectedOption.pergunta}
                  </h3>
                  <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                    {selectedOption.resposta}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedOption(null)}
                  className="w-full"
                >
                  Fazer Outra Pergunta
                </Button>
              </div>
            )}

            {/* WhatsApp CTA */}
            <div className="border-t pt-6">
              <div className="text-center mb-4">
                <p className="text-gray-600">
                  Não encontrou o que procura?
                </p>
              </div>
              <Button 
                onClick={handleWhatsApp}
                className="w-full h-14 bg-green-600 hover:bg-green-700 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar com Atendente no WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}