import React, { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/PagamentoDinheiro.module.css';
import logoOsa from '/osaCompleto.png';
import iconeDinheiro from '../assets/dinheiro.png';
import { finalizarCompraUniforme } from '../components/finalizarCompraUniforme'
import { CarrinhoContext } from '../context/CarrinhoContextUniformes.jsx';
import { ClienteContext } from '../context/clienteContext.jsx';
import { fetchUniformes, buscarDetalhesDoCarrinho } from '../components/fetchUniformes.jsx';

export default function PagamentoDinheiro() {
    const { carrinho } = useContext(CarrinhoContext)
    const { cliente } = useContext(ClienteContext)
    const navigate = useNavigate();
    const [uniformes, setUniformes] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/descanso');
        }, 600000);

        async function carregarDados() {
            const produtos = await fetchUniformes();
            setUniformes(produtos);

            if (carrinho.length > 0) {
                const detalhes = await buscarDetalhesDoCarrinho(carrinho);
                const valorTotal = detalhes.reduce((acc, item) => acc + (item.Preço * item.quantidade), 0);
                setTotal(valorTotal);
            }
        }
        carregarDados();

        return () => clearTimeout(timer);
    }, [navigate, carrinho]);

    useEffect(() => {
          if (uniformes.length === 0) return;
    
          ok();
        }, [uniformes]);

    const ok = () => {
        const pagamento = {
            formaPagamento: 'Dinheiro',
            pago: 'false'
        }
        finalizarCompraUniforme(pagamento, cliente, carrinho, uniformes);
        alert("Compra finalizada! Dirija-se ao caixa para efetuar o pagamento.");
        navigate('/descanso');
    }

    return (
        <div className={styles.paginaDinheiro}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>

            <main className={styles.conteudo}>
                <img src={iconeDinheiro} alt="Dinheiro" className={styles.iconeCabecalho} />
                <h1 className={styles.titulo}>Dinheiro</h1>
                <div className={styles.totalContainer}>
                    <p className={styles.totalValor}>R$ {total.toFixed(2)}</p>
                </div>
                <p className={styles.instrucao}>
                    O pagamento deverá ser<br />realizado juntamente com a<br />retirada do produto com o<br />funcionário responsável.
                </p>
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />
        </div>
    );
}
