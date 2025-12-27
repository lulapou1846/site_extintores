import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { Button } from '@/components/ui/button';
import { Shield, Wrench, Package, HeadphonesIcon, CheckCircle, Award, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const services = [
    {
      icon: Package,
      title: 'Venda de Extintores',
      description: 'Ampla variedade de extintores para todos os tipos de proteção',
      color: 'text-red-600'
    },
    {
      icon: Wrench,
      title: 'Recarga e Manutenção',
      description: 'Serviços especializados para manter seus equipamentos em perfeito funcionamento',
      color: 'text-blue-600'
    },
    {
      icon: Shield,
      title: 'Instalação Profissional',
      description: 'Instalação técnica seguindo todas as normas de segurança',
      color: 'text-yellow-600'
    },
    {
      icon: HeadphonesIcon,
      title: 'Consultoria Técnica',
      description: 'Orientação especializada para escolha e manutenção adequada',
      color: 'text-green-600'
    },
  ];

  const reasons = [
    { icon: Award, text: 'Empresa Certificada' },
    { icon: Users, text: 'Equipe Especializada' },
    { icon: Clock, text: 'Atendimento Rápido' },
    { icon: CheckCircle, text: 'Qualidade Garantida' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-red-800 text-white overflow-hidden min-h-[600px]">
        <div className="absolute inset-0 bg-black/30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534330207526-8e81f10ec6fc?w=1920&q=80')",
            filter: 'brightness(0.6)'
          }}
        ></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                SUA SEGURANÇA É NOSSA <span className="text-yellow-400">PRIORIDADE</span>
              </h1>
              <p className="text-xl sm:text-2xl mb-4 text-gray-100">
                Especialistas em prevenção e combate a incêndios
              </p>
              <p className="text-lg mb-8 text-yellow-300 font-semibold">
                🔥 Atendemos todo o estado de Pernambuco
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to={createPageUrl('Produtos')}>
                  <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-6 w-full sm:w-auto">
                    Ver Produtos
                  </Button>
                </Link>
                <Link to={createPageUrl('Contato')}>
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-700 font-bold text-lg px-8 py-6 w-full sm:w-auto">
                    Solicitar Orçamento
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6947e82b106c0a50d9e8a030/992a04476_image.png"
                alt="Extintores LA"
                className="w-full max-w-md drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              NOSSOS <span className="text-red-600">SERVIÇOS</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Soluções completas em segurança contra incêndio para sua empresa ou residência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-red-600"
              >
                <service.icon className={`w-12 h-12 ${service.color} mb-4`} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              POR QUE ESCOLHER A <span className="text-yellow-400">EXTINTORES LA?</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
                  <reason.icon className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                  <p className="font-bold">{reason.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black mb-6">
            PROTEJA O QUE É IMPORTANTE PARA VOCÊ
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Entre em contato agora e garanta a segurança do seu patrimônio
          </p>
          <Link to={createPageUrl('Contato')}>
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-12 py-6">
              FALE CONOSCO AGORA
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}