import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Check, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function Produtos() {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const { data: produtos = [], isLoading } = useQuery({
    queryKey: ['produtos'],
    queryFn: () => base44.entities.Produto.list(),
  });

  const categories = {
    extintor_agua: 'Extintor de Água',
    extintor_co2: 'Extintor de CO2',
    extintor_po_quimico: 'Extintor de Pó Químico',
    extintor_espuma: 'Extintor de Espuma',
    extintor_veiculo: 'Extintores Veiculares',
    equipamento: 'Equipamentos e Hidrantes',
    sinalizacao: 'Sinalização de Segurança',
    acessorio: 'Acessórios e Suportes',
    servico: 'Serviços Técnicos',
    consultoria: 'Consultoria e Projetos',
    kit: 'Kits Completos'
  };

  const addToList = (produto) => {
    const stored = JSON.parse(localStorage.getItem('extintores_lista') || '[]');
    const exists = stored.find(p => p.id === produto.id);
    
    if (exists) {
      toast.info('Produto já está na lista');
    } else {
      stored.push({ ...produto, quantidade: 1 });
      localStorage.setItem('extintores_lista', JSON.stringify(stored));
      window.dispatchEvent(new Event('storage-update'));
      toast.success('Produto adicionado à lista!');
    }
  };

  const sendToWhatsApp = (produto) => {
    const message = encodeURIComponent(
      `Olá, estou interessado no produto:\n\n*${produto.nome}*\n\nGostaria de negociar.`
    );
    window.open(`https://wa.me/5581988658323?text=${message}`, '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header com Background */}
        <div className="relative -mt-12 mb-12 py-20 px-4 bg-gradient-to-br from-red-700 to-red-900 rounded-3xl overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80')"
            }}
          ></div>
          <div className="relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
              NOSSOS <span className="text-yellow-400">PRODUTOS</span>
            </h1>
            <p className="text-lg text-gray-100 max-w-2xl mx-auto">
              Equipamentos certificados e de alta qualidade para sua segurança
            </p>
          </div>
        </div>

        {/* Tabs por Categoria */}
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent">
            <TabsTrigger value="all" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Todos
            </TabsTrigger>
            {Object.entries(categories).map(([key, value]) => (
              <TabsTrigger 
                key={key} 
                value={key}
                className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
              >
                {value}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all">
            <ProductGrid 
              produtos={produtos} 
              addToList={addToList} 
              sendToWhatsApp={sendToWhatsApp}
            />
          </TabsContent>

          {Object.keys(categories).map((category) => (
            <TabsContent key={category} value={category}>
              <ProductGrid 
                produtos={produtos.filter(p => p.categoria === category)} 
                addToList={addToList}
                sendToWhatsApp={sendToWhatsApp}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

function ProductGrid({ produtos, addToList, sendToWhatsApp }) {
  if (produtos.length === 0) {
    return (
      <div className="text-center py-20 px-4">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-bold text-gray-700 mb-2">Categoria sem produtos no momento</h3>
        <p className="text-gray-500">Entre em contato para consultar disponibilidade</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {produtos.map((produto, index) => (
        <motion.div
          key={produto.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-red-600 group">
            <CardContent className="p-6 flex flex-col h-full">
              {/* Imagem */}
              <div className="relative w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 overflow-hidden">
                {produto.imagem ? (
                  <img 
                    src={produto.imagem} 
                    alt={produto.nome}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="text-gray-400 text-4xl flex items-center justify-center h-full">🧯</div>
                )}
                {produto.destaque && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    ⭐ DESTAQUE
                  </div>
                )}
              </div>

              {/* Nome */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">{produto.nome}</h3>

              {/* Descrição */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{produto.descricao}</p>

              {/* Aplicação */}
              {produto.aplicacao && (
                <div className="mb-4">
                  <p className="font-semibold text-sm text-red-600 mb-1">Para que serve:</p>
                  <p className="text-gray-700 text-sm">{produto.aplicacao}</p>
                </div>
              )}

              {/* Vantagens */}
              {produto.vantagens && produto.vantagens.length > 0 && (
                <div className="mb-4">
                  <p className="font-semibold text-sm text-blue-600 mb-2">Vantagens:</p>
                  <ul className="space-y-1">
                    {produto.vantagens.slice(0, 3).map((vantagem, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start">
                        <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{vantagem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Botões */}
              <div className="mt-auto space-y-2">
                <Button 
                  onClick={() => sendToWhatsApp(produto)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Negociar pelo WhatsApp
                </Button>
                <Button 
                  onClick={() => addToList(produto)}
                  variant="outline"
                  className="w-full border-red-600 text-red-600 hover:bg-red-50"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar à Lista
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}