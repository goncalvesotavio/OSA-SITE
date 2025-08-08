import { useState, useContext } from 'react';
import { novaVendaUniforme, detalhesVendaUniforme, estoque, editarEstoque } from './fetchCompras.jsx';
import { buscarDetalhesDoCarrinho } from './fetchUniformes.jsx';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes';

export async function finalizarCompraUniforme(pagamento, cliente, carrinho, produtos) {
  const itensNoCarrinho = carrinho.filter(item => item.quantidade > 0);
  
  const detalhes = await buscarDetalhesDoCarrinho(carrinho)

  const total = itensNoCarrinho.reduce((acc, item) => {
    const produto = produtos.find(p => p.id_uniforme === item.id_uniforme);
    return acc + (produto ? produto.Preço * item.quantidade : 0);
  }, 0);

  if (itensNoCarrinho.length === 0) {
    return null;
  }

  const dataFormatada = new Date().toISOString().split('T')[0];

  const infos = {
    data: dataFormatada,
    formaPagamento: pagamento.formaPagamento,
    pago: pagamento.pago,
    total: total,
  };

  const id_venda = await novaVendaUniforme(cliente, infos)

  for (let x = 0; x < carrinho.length; x++) {
    const qtd = carrinho[x].quantidade;
    const precoUnitario = detalhes[x].Preço;
    const infosDetalhes = {
      id_venda: id_venda,
      id_uniforme: carrinho[x].id_uniforme,
      qtd,
      id_estoque: carrinho[x].id_estoque,
      precoUnitario,
      precoTotal: qtd * precoUnitario,
    }
    await detalhesVendaUniforme(infosDetalhes);

    const Estoque = await estoque(infosDetalhes)
    if (!Estoque || Estoque.Qtd_estoque == null) {
      console.warn('Estoque não encontrado ou quantidade nula para id:', infosDetalhes.id_estoque);
      continue
    }
    const infosEstoque = {
      id_estoque: carrinho[x].id_estoque,
      id_uniforme: carrinho[x].id_uniforme,
      tamanho: Estoque.Tamanho,
      novaQtd: Estoque.Qtd_estoque - infosDetalhes.qtd
    }
    await editarEstoque(infosEstoque)
  }

  const { limparCarrinho } = useContext(CarrinhoContext)
  limparCarrinho()
}