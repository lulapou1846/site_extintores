import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Trash2, Send, Plus, Minus } from 'lucide-react';
import { toast } from 'sonner';

export default function Lista() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    loadLista();
  }, []);

  const loadLista = () => {
    const stored = JSON.parse(localStorage.getItem('extintores_lista') || '[]');
    setLista(stored);
  };

  const updateQuantidade = (id, delta) => {
    const updated = lista.map(item => {
      if (item.id === id) {
        const newQtd = Math.max(1, item.quantidade + delta);
        return { ...item, quantidade: newQtd };
      }
      return item;
    });
    setLista(updated);
    localStorage.setItem('extintores_lista', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage-update'));
  };

  const removeItem = (id) => {
    const updated = lista.filter(item => item.id !== id);
    setLista(updated);
    localStorage.setItem('extintores_lista', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage-update'));
    toast.success('Produto removido da lista');
  };

  const sendListToWhatsApp = () => {
    if (lista.length === 0) {
      toast.error('Adicione produtos à lista primeiro');
      return;
    }

    let message = 'Olá, vim pelo site Extintores LA e estou interessado nesses produtos:\n\n';
    
    lista.forEach((item, index) => {
      message += `${index + 1}. *${item.nome}*\n   Quantidade: ${item.quantidade}\n\n`;
    });

    message += 'Gostaria de negociar.';

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5581988658323?text=${encoded}`, '_blank');
  };

  const clearList = () => {
    setLista([]);
    localStorage.removeItem('extintores_lista');
    window.dispatchEvent(new Event('storage-update'));
    toast.success('Lista limpa');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
            MINHA <span className="text-red-600">LISTA</span>
          </h1>
          <p className="text-gray-600">
            {lista.length} {lista.length === 1 ? 'produto selecionado' : 'produtos selecionados'}
          </p>
        </div>

        {lista.length === 0 ? (
          <Card>
            <CardContent className="py-20 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sua lista está vazia</h3>
              <p className="text-gray-600 mb-6">Adicione produtos para enviar ao WhatsApp</p>
              <Button onClick={() => window.location.href = '/Produtos'} className="bg-red-600 hover:bg-red-700">
                Ver Produtos
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Lista de Produtos */}
            <div className="space-y-4 mb-8">
              {lista.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Imagem */}
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {item.imagem ? (
                          <img src={item.imagem} alt={item.nome} className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <span className="text-3xl">🧯</span>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 truncate">{item.nome}</h3>
                        <p className="text-sm text-gray-600 truncate">{item.descricao}</p>
                      </div>

                      {/* Quantidade */}
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantidade(item.id, -1)}
                          className="h-8 w-8"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantidade}
                          readOnly
                          className="w-16 text-center"
                        />
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantidade(item.id, 1)}
                          className="h-8 w-8"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Remover */}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Ações */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={sendListToWhatsApp}
                className="flex-1 bg-green-600 hover:bg-green-700 text-lg py-6"
              >
                <Send className="w-5 h-5 mr-2" />
                Enviar Lista para WhatsApp
              </Button>
              <Button
                onClick={clearList}
                variant="outline"
                className="sm:w-auto border-red-600 text-red-600 hover:bg-red-50"
              >
                Limpar Lista
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}