import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = encodeURIComponent(
      `*Novo Contato pelo Site*\n\n` +
      `Nome: ${formData.nome}\n` +
      `Email: ${formData.email}\n` +
      `Telefone: ${formData.telefone}\n\n` +
      `Mensagem:\n${formData.mensagem}`
    );

    window.open(`https://wa.me/5581988658323?text=${message}`, '_blank');
    
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    toast.success('Redirecionando para o WhatsApp...');
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá, vim pelo site Extintores LA e preciso de atendimento.');
    window.open(`https://wa.me/5581988658323?text=${message}`, '_blank');
  };

  const contatos = [
    {
      icon: Phone,
      titulo: 'Telefone / WhatsApp',
      info: '(81) 98865-8323',
      link: 'tel:+5581988658323',
      color: 'text-blue-600'
    },
    {
      icon: MessageCircle,
      titulo: 'WhatsApp Direto',
      info: '(81) 98865-8323',
      link: 'https://wa.me/5581988658323',
      color: 'text-green-600'
    },
    {
      icon: Mail,
      titulo: 'E-mail',
      info: 'lucianopeextintores@hotmail.com',
      link: 'mailto:lucianopeextintores@hotmail.com',
      color: 'text-red-600'
    },
    {
      icon: MapPin,
      titulo: 'Localização',
      info: 'Recife - PE (Atendemos todo Pernambuco)',
      link: null,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            ENTRE EM <span className="text-red-600">CONTATO</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para atender você. Escolha a melhor forma de contato!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Formulário */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envie sua Mensagem
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <Input
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    placeholder="Seu nome"
                    className="h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="seu@email.com"
                    className="h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <Input
                    type="tel"
                    required
                    value={formData.telefone}
                    onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                    placeholder="(11) 99999-9999"
                    className="h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    required
                    value={formData.mensagem}
                    onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                    placeholder="Como podemos ajudar?"
                    className="h-32"
                  />
                </div>

                <Button type="submit" className="w-full h-12 bg-red-600 hover:bg-red-700 text-lg">
                  <Send className="w-5 h-5 mr-2" />
                  Enviar via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Informações de Contato */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Informações de Contato
                </h2>

                <div className="space-y-4">
                  {contatos.map((contato, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <contato.icon className={`w-6 h-6 ${contato.color} flex-shrink-0 mt-1`} />
                      <div>
                        <p className="font-semibold text-gray-900">{contato.titulo}</p>
                        {contato.link ? (
                          <a 
                            href={contato.link}
                            className="text-gray-600 hover:text-red-600 transition-colors"
                            target={contato.link.startsWith('http') ? '_blank' : undefined}
                          >
                            {contato.info}
                          </a>
                        ) : (
                          <p className="text-gray-600">{contato.info}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* WhatsApp Direto */}
            <Card className="bg-gradient-to-br from-green-600 to-green-700">
              <CardContent className="p-8 text-white text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">
                  Prefere Falar Direto?
                </h3>
                <p className="mb-6 text-green-100">
                  Clique no botão abaixo e fale diretamente conosco pelo WhatsApp
                </p>
                <Button 
                  onClick={handleWhatsApp}
                  size="lg"
                  className="bg-white text-green-600 hover:bg-gray-100 font-bold"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Abrir WhatsApp
                </Button>
              </CardContent>
            </Card>

            {/* Horário */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">
                  Horário de Atendimento
                </h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>📅 Segunda a Sexta: 8h às 18h</p>
                  <p>📅 Sábado: 8h às 13h</p>
                  <p>📅 Domingo e Feriados: Fechado</p>
                  <p className="text-green-600 font-semibold mt-3">💬 WhatsApp: Atendimento rápido!</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Área de Atendimento */}
        <Card>
          <CardContent className="p-8 text-center">
            <MapPin className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Área de Atendimento
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              <strong className="text-red-600">Atendemos todo o estado de Pernambuco</strong> com 
              serviços de venda, instalação, manutenção e recarga de extintores.
              Nossa base está localizada em <strong>Recife - PE</strong>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}