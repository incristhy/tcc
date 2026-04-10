import React, { useState } from 'react';
import './Medicao.css';

const MediacaoInicial = ({ onFinalizar }) => {
    const [passo, setPasso] = useState(1);
    const [feedback, setFeedback] = useState('');

    const lidarComRespostaMatematica = (tipo) => {
        if (tipo === 'sim') {
            setFeedback("Essa é uma percepção muito comum no dia a dia. Muitos acreditam que podem 'vencer o sistema'. Vamos descobrir juntos se esses padrões são reais ou apenas ilusões da nossa mente?");
        } else {
            setFeedback("Excelente ponto de partida! Ter essa clareza matemática é um diferencial. Vamos aprofundar como essa probabilidade funciona na prática?");
        }
        setPasso(3);
    };

    return (
        <div className="mediacao-percurso">
            <div className="mediacao-card">

                {/* PASSO 1: ACOLHIMENTO */}
                {passo === 1 && (
                    <div className="fade-in">
                        <span className="step-indicator">Introdução ao Percurso</span>
                        <h1 style={{ color: '#2d3748', fontSize: '28px' }}>Antes de começar... 🗣️</h1>

                        <div className="texto-boas-vindas" style={{ textAlign: 'left', marginTop: '20px' }}>
                            <p style={{ fontSize: '16px', color: '#4a5568', lineHeight: '1.6' }}>
                                Este ambiente foi desenvolvido como um <strong>instrumento de cocientização</strong> para apoiar a reflexão sobre jogos de azar. (Mudar: Para ser utilizado tanto por professores como estudantes do Ensino Medio)
                            </p>

                            <p style={{ fontSize: '16px', color: '#4a5568', lineHeight: '1.6' }}>
                                Vamos agora explorar como esses jogos funcionam na prática, relacionando conceitos matemáticos e aspectos comportamentais.
                            </p>

                            <p style={{ fontSize: '15px', color: '#718096', fontStyle: 'italic', background: '#f8fafc', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #ed8936' }}>
                                "Ao longo do percurso, observe não apenas os resultados, mas também como as decisões são influenciadas durante o jogo."
                            </p>
                        </div>

                        <button className="btn-proximo" onClick={() => setPasso(2)}>
                            Entendi. Continuar →
                        </button>
                    </div>
                )}

                {/* PASSO 2: O CONFLITO COGNITIVO (Vygotsky) */}
                {passo === 2 && (
                    <div className="fade-in">
                        <span className="step-indicator">Percepção Social</span>
                        <h2>Você acredita que é possível ganhar dinheiro  a longo prazo?</h2>
                        <div className="button-group-vertical">
                            <button className="btn-option sim" onClick={() => lidarComRespostaMatematica('sim')}>
                                Sim, com a estratégia certa dá para ganhar.
                            </button>
                            <button className="btn-option nao" onClick={() => lidarComRespostaMatematica('nao')}>
                                Não, o resultado é pura matemática e sorte.
                            </button>
                        </div>
                    </div>
                )}

                {/* PASSO 3: A MEDIAÇÃO (O feedback que constrói sentido) */}
                {passo === 3 && (
                    <div className="fade-in">
                        <span className="step-indicator">Mediação Científica</span>
                        <h2>Interessante...</h2>
                        <div className="feedback-box">
                            <p>{feedback}</p>
                        </div>
                        <p className="final-invite">Agora, vamos transformar essa percepção em conhecimento técnico?</p>
                        <button className="btn-iniciar" onClick={onFinalizar}>
                            Iniciar Percurso de Aprendizagem
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default MediacaoInicial;