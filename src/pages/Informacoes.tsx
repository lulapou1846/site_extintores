import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Flame, Droplets, Wind, Zap, FileText, AlertCircle, Shield, BookOpen } from 'lucide-react';

export default function Informacoes() {
  const tiposExtintores = [
    {
      icon: Droplets,
      tipo: 'Extintor de Água',
      cor: 'Vermelho',
      classe: 'Classe A',
      uso: 'Incêndios em materiais sólidos como madeira, papel, tecidos',
      naoUsar: 'Não usar em equipamentos elétricos energizados',
      color: 'text-blue-600'
    },
    {
      icon: Wind,
      tipo: 'Extintor de CO2',
      cor: 'Vermelho com faixa verde',
      classe: 'Classe C',
      uso: 'Ideal para equipamentos elétricos, não conduz eletricidade',
      naoUsar: 'Não recomendado para ambientes fechados sem ventilação',
      color: 'text-green-600'
    },
    {
      icon: Flame,
      tipo: 'Extintor de Pó Químico',
      cor: 'Vermelho',
      classe: 'Classes A, B e C',
      uso: 'Versátil, combate vários tipos de incêndio',
      naoUsar: 'Pode danificar equipamentos eletrônicos sensíveis',
      color: 'text-yellow-600'
    },
    {
      icon: Zap,
      tipo: 'Extintor de Pó ABC',
      cor: 'Vermelho',
      classe: 'Classes A, B e C',
      uso: 'Multipropósito, combate diferentes tipos de fogo',
      naoUsar: 'Resíduo pode ser difícil de limpar',
      color: 'text-purple-600'
    }
  ];

  const normas = [
    {
      titulo: 'NBR 12693',
      descricao: 'Sistemas de proteção por extintores de incêndio'
    },
    {
      titulo: 'NR 23',
      descricao: 'Proteção contra incêndios no ambiente de trabalho'
    },
    {
      titulo: 'NBR 10897',
      descricao: 'Sistemas de proteção contra incêndio por chuveiros automáticos'
    },
    {
      titulo: 'IT 21',
      descricao: 'Sistema de proteção por extintores de incêndio (SP)'
    }
  ];

  const dicasSeguranca = [
    'Mantenha os extintores em locais visíveis e de fácil acesso',
    'Realize inspeções mensais visuais nos equipamentos',
    'Faça a recarga anual ou após qualquer uso',
    'Treine sua equipe para usar os extintores corretamente',
    'Sinalize adequadamente a localização dos equipamentos',
    'Mantenha o caminho até o extintor sempre desobstruído',
    'Respeite a validade e prazo de recarga dos extintores',
    'Tenha extintores adequados para cada tipo de risco'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            INFORMAÇÕES E <span className="text-red-600">SEGURANÇA</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça os tipos de extintores, normas e dicas essenciais de segurança
          </p>
        </div>

        <Tabs defaultValue="tipos" className="space-y-8">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="tipos">
              <Flame className="w-4 h-4 mr-2" />
              Tipos
            </TabsTrigger>
            <TabsTrigger value="recarga">
              <Shield className="w-4 h-4 mr-2" />
              Recarga
            </TabsTrigger>
            <TabsTrigger value="normas">
              <FileText className="w-4 h-4 mr-2" />
              Normas
            </TabsTrigger>
            <TabsTrigger value="dicas">
              <BookOpen className="w-4 h-4 mr-2" />
              Dicas
            </TabsTrigger>
          </TabsList>

          {/* Tipos de Extintores */}
          <TabsContent value="tipos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tiposExtintores.map((extintor, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <extintor.icon className={`w-12 h-12 ${extintor.color}`} />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{extintor.tipo}</h3>
                        <p className="text-sm text-gray-600">Cor: {extintor.cor}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-red-600 mb-1">Classe:</p>
                        <p className="text-gray-700">{extintor.classe}</p>
                      </div>
                      
                      <div>
                        <p className="font-semibold text-green-600 mb-1">✓ Indicado para:</p>
                        <p className="text-gray-700">{extintor.uso}</p>
                      </div>
                      
                      <div>
                        <p className="font-semibold text-red-600 mb-1">✗ Não usar em:</p>
                        <p className="text-gray-700">{extintor.naoUsar}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Importância da Recarga */}
          <TabsContent value="recarga">
            <Card>
              <CardContent className="p-8">
                <div className="max-w-3xl mx-auto">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Por que a Recarga é Importante?
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <Shield className="w-8 h-8 text-red-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Eficácia Garantida</h3>
                        <p className="text-gray-700">
                          Com o tempo, o agente extintor pode perder suas propriedades. A recarga regular 
                          garante que o equipamento funcionará quando mais precisar.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <AlertCircle className="w-8 h-8 text-yellow-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Conformidade Legal</h3>
                        <p className="text-gray-700">
                          As normas exigem recarga anual. Manter em dia evita multas e garante 
                          que você está em conformidade com a legislação.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <FileText className="w-8 h-8 text-blue-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Manutenção Preventiva</h3>
                        <p className="text-gray-700">
                          Durante a recarga, técnicos especializados inspecionam todo o equipamento, 
                          identificando e corrigindo possíveis problemas antes que se tornem críticos.
                        </p>
                      </div>
                    </div>

                    <div className="bg-red-50 border-l-4 border-red-600 p-4 mt-6">
                      <p className="font-bold text-red-900 mb-2">⚠️ Atenção:</p>
                      <p className="text-red-800">
                        A recarga deve ser feita anualmente ou após qualquer uso, mesmo que parcial. 
                        Não arrisque sua segurança com equipamentos vencidos!
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Normas */}
          <TabsContent value="normas">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {normas.map((norma, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <FileText className="w-8 h-8 text-blue-600 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{norma.titulo}</h3>
                        <p className="text-gray-700">{norma.descricao}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Documentação Necessária
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    Certificado de recarga atualizado
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    Etiquetas de identificação e validade
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    Registro de manutenção e inspeções
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    Projeto de proteção contra incêndio (quando aplicável)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dicas */}
          <TabsContent value="dicas">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dicasSeguranca.map((dica, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 pt-1">{dica}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-8 bg-gradient-to-br from-red-600 to-red-700">
              <CardContent className="p-8 text-white text-center">
                <h3 className="text-2xl font-bold mb-4">
                  Precisa de Ajuda Profissional?
                </h3>
                <p className="text-lg mb-6">
                  Nossa equipe está pronta para orientar e garantir a segurança do seu espaço
                </p>
                <a href="/Contato">
                  <button className="bg-white text-red-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                    Entre em Contato
                  </button>
                </a>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}