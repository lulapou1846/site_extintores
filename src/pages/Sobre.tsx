import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Award, Users, Clock, Target, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sobre() {
  const valores = [
    {
      icon: Shield,
      titulo: 'Segurança em Primeiro Lugar',
      descricao: 'Nossa missão é proteger vidas e patrimônios com soluções confiáveis',
      color: 'text-red-600'
    },
    {
      icon: Award,
      titulo: 'Qualidade Certificada',
      descricao: 'Produtos e serviços que atendem todas as normas técnicas',
      color: 'text-yellow-600'
    },
    {
      icon: Users,
      titulo: 'Equipe Especializada',
      descricao: 'Profissionais treinados e capacitados para melhor atendê-lo',
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      titulo: 'Atendimento Ágil',
      descricao: 'Rapidez e eficiência em todos os nossos serviços',
      color: 'text-green-600'
    },
    {
      icon: Target,
      titulo: 'Compromisso com Resultados',
      descricao: 'Dedicação total para superar suas expectativas',
      color: 'text-purple-600'
    },
    {
      icon: Heart,
      titulo: 'Atendimento Humanizado',
      descricao: 'Tratamos cada cliente com respeito e atenção',
      color: 'text-pink-600'
    }
  ];

  const diferenciais = [
    'Mais de 10 anos de experiência no mercado',
    'Equipe técnica certificada e qualificada',
    'Atendimento personalizado para cada cliente',
    'Produtos de alta qualidade e certificados',
    'Suporte completo: venda, instalação e manutenção',
    'Compromisso com prazos e qualidade',
    'Preços justos e competitivos',
    'Atuação em toda região'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-700 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl font-black mb-6">
              SOBRE A <span className="text-yellow-400">EXTINTORES LA</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Especialistas em prevenção e combate a incêndios, trabalhando com 
              profissionalismo e compromisso para garantir sua segurança
            </p>
          </motion.div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Nossa História
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  A <strong className="text-red-600">Extintores LA</strong> nasceu com um propósito claro: 
                  oferecer soluções completas em segurança contra incêndios com qualidade, 
                  profissionalismo e compromisso.
                </p>
                <p>
                  Ao longo de mais de uma década no mercado, nos tornamos referência na 
                  venda, instalação e manutenção de equipamentos de combate a incêndio, 
                  atendendo desde pequenos comércios até grandes empresas.
                </p>
                <p>
                  Nossa equipe é formada por profissionais certificados e constantemente 
                  treinados para oferecer o melhor atendimento e garantir que seus 
                  equipamentos estejam sempre em perfeitas condições de uso.
                </p>
                <p className="font-semibold text-red-600">
                  Acreditamos que segurança não é gasto, é investimento no que realmente importa: 
                  vidas e patrimônio.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              NOSSOS <span className="text-red-600">VALORES</span>
            </h2>
            <p className="text-lg text-gray-600">
              Princípios que guiam nosso trabalho diariamente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valores.map((valor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-red-600">
                  <CardContent className="p-6 text-center">
                    <valor.icon className={`w-16 h-16 ${valor.color} mx-auto mb-4`} />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{valor.titulo}</h3>
                    <p className="text-gray-600">{valor.descricao}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              NOSSOS <span className="text-red-600">DIFERENCIAIS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {diferenciais.map((diferencial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                      ✓
                    </div>
                    <p className="text-gray-700 font-medium">{diferencial}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black mb-6">
            FAÇA PARTE DA NOSSA HISTÓRIA
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Entre em contato e descubra como podemos ajudar a proteger o que é importante para você
          </p>
          <a href="/Contato">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-12 py-4 rounded-lg transition-colors">
              FALE CONOSCO
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}