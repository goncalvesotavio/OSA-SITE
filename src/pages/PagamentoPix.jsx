import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/PagamentoPix.module.css';
import logoOsa from '/osaCompleto.png';
import iconePix from '../assets/pix.png';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes';
import { ClienteContext } from '../context/clienteContext';
import { buscarDetalhesDoCarrinho, fetchUniformes } from '../components/fetchUniformes';
import { finalizarCompraUniforme } from '../components/finalizarCompraUniforme';

const IconeSetaAbaixo = () => (
    <svg className={styles.seta} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
);

export default function PagamentoPix() {
    const navigate = useNavigate();
    const { carrinho } = useContext(CarrinhoContext);
    const { cliente } = useContext(ClienteContext);
    const [total, setTotal] = useState(0);
    const [uniformes, setUniformes] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/descanso');
        }, 30000);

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
            formaPagamento: 'Pix',
            pago: 'false'
        }
        finalizarCompraUniforme(pagamento, cliente, carrinho, uniformes);
        alert("Compra finalizada! Dirija-se ao caixa para efetuar o pagamento.");
        navigate('/descanso');
    }

    return (
        <div className={styles.paginaPix}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>

            <main className={styles.conteudo}>
                <img src={iconePix} alt="PIX" className={styles.iconePix} />
                <h1 className={styles.tituloPix}>PIX</h1>
                <div className={styles.totalContainer}>
                    <p className={styles.totalValor}>R$ {total.toFixed(2)}</p>
                </div>
                <p className={styles.instrucao}>
                    Escaneie o QR Code na<br />máquina de cartão
                </p>
                <IconeSetaAbaixo />
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />
        </div>
    );
}
