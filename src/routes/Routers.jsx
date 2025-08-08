import { Routes, Route, Navigate } from 'react-router-dom';
import { CarrinhoProvider } from '../context/CarrinhoContextUniformes';
import { ClienteProvider } from '../context/clienteContext';

import TelaDescanso from '../pages/TelaDescanso';
import PaginaInicial from '../pages/PaginaInicial';
import TelaInicialUniformes from '../pages/TelaInicialUniformes';
import DetalhesProdutos from '../pages/DetalhesProdutos';
import VisualizarCarrinho from '../pages/VisualizarCarrinho';
import InfosCliente from '../pages/InfosCliente';
import ConfirmacaoCompra from '../pages/ConfirmacaoCompra';
import TermosUso from '../pages/TermosUso';
import FormaPagamento from '../pages/FormaPagamento';
import PagamentoPix from '../pages/PagamentoPix';
import PagamentoCartao from '../pages/PagamentoCartao';
import CartaoDebito from '../pages/CartaoDebito';
import CartaoCredito from '../pages/CartaoCredito';
import PagamentoDinheiro from '../pages/PagamentoDinheiro';

function Routers() {
    return (
        <CarrinhoProvider>
            <ClienteProvider>
                <Routes>
                    <Route path="/descanso" element={<TelaDescanso />} />

                    <Route path="/" element={<TelaDescanso />} />
                    <Route path="/inicio" element={<PaginaInicial />} />

                    <Route path="/uniformes" element={<TelaInicialUniformes />} />


                    <Route path="/uniforme/:id_uniforme" element={<DetalhesProdutos />} />
                    <Route path="/carrinho" element={<VisualizarCarrinho />} />
                    <Route path="/informacoes" element={<InfosCliente />} />
                    <Route path="/confirmacao-compra" element={<ConfirmacaoCompra />} />
                    <Route path="/termos-de-uso" element={<TermosUso />} />
                    <Route path="/forma-pagamento" element={<FormaPagamento />} />
                    <Route path="/pagamento-pix" element={<PagamentoPix />} />
                    <Route path="/pagamento-cartao" element={<PagamentoCartao />} />
                    <Route path="/pagamento-cartao-debito" element={<CartaoDebito />} />
                    <Route path="/pagamento-cartao-credito" element={<CartaoCredito />} />
                    <Route path="/pagamento-dinheiro" element={<PagamentoDinheiro />} />


                    <Route path="*" element={<Navigate to="/descanso" />} />
                </Routes>
            </ClienteProvider>
        </CarrinhoProvider>
    )
}

export default Routers;
