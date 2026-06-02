import React, { useState, useEffect } from 'react';
import './Medicao.css';

const MediacaoInicial = ({ onFinalizar }) => {
    const [etapa, setEtapa] = useState(1);
    const [videoAssistido, setVideoAssistido] = useState(false);
    const [mostrarOutrosRelatos, setMostrarOutrosRelatos] = useState(false);

    // Carrega a API do YouTube para monitorar o término do vídeo de forma automática
    useEffect(() => {
        if (etapa === 2) {
            // Se a API já existir, inicializa o player, senão injeta o script
            if (!window.YT) {
                const tag = document.createElement('script');
                tag.src = "https://www.youtube.com/iframe_api";
                const firstScriptTag = document.getElementsByTagName('script')[0];
                firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
                
                window.onYouTubeIframeAPIReady = criarPlayer;
            } else {
                criarPlayer();
            }
        }

        function criarPlayer() {
            new window.YT.Player('player-youtube', {
                events: {
                    'onStateChange': (event) => {
                        // window.YT.PlayerState.ENDED corresponde ao valor 0 (vídeo finalizado)
                        if (event.data === 0) {
                            setVideoAssistido(true);
                        }
                    }
                }
            });
        }
    }, [etapa]);

    return (
        <div className="mediacao-percurso" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <div className="mediacao-card" style={{ background: '#ffffff', borderRadius: '12px', padding: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                
                {/* 🧠 ETAPA 1: O GRANDE DILEMA */}
                {etapa === 1 && (
                    <div className="fade-in" style={{ textAlign: 'center' }}>
                        <span className="step-indicator" style={{ background: '#edf2f7', color: '#4a5568', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>O Grande Dilema</span>
                        <h2 className="pergunta-provocativa" style={{ fontSize: '22px', color: '#1a202c', marginTop: '15px', lineHeight: '1.4' }}>
                            Se o jogo é "aleatório", por que o dono do cassino nunca fica pobre? 💸
                        </h2>
                        <p style={{ color: '#718096', marginTop: '15px', fontSize: '15px', lineHeight: '1.6' }}>
                            Qual é a sua percepção real sobre isso? Antes de iniciarmos, precisamos encarar um fato importante da realidade.
                        </p>
                        
                        <button 
                            className="btn-proximo" 
                            onClick={() => setEtapa(2)}
                            style={{ width: '100%', marginTop: '25px', background: '#3182ce', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
                        >
                            Ver Relato da Realidade →
                        </button>
                    </div>
                )}

                {/* 🔴 ETAPA 2: O VÍDEO INTEGRADO E RELATOS ADICIONAIS */}
                {etapa === 2 && (
                    <div className="fade-in" style={{ color: '#2d3748' }}>
                        <div className="relatos-header" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                            <span style={{ fontSize: '22px' }}>📰</span>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#1a202c' }}>
                                Mural da Realidade: Impacto Real
                            </h3>
                        </div>

                        <p style={{ color: '#4a5568', fontSize: '14px', lineHeight: '1.5', marginBottom: '20px' }}>
                            Antes de acessar o guia de prevenção, assista ao relato de como o <strong>Fortune Tiger ("jogo do tigrinho")</strong> afetou a trajetória de um jovem:
                        </p>

                        {/* CONTAINER DO IFRAME EMBUTIDO */}
                        <div className="card-relato video" style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: '20px' }}>
                            <h4 style={{ margin: '0 0 5px 0', color: '#1a202c', fontSize: '16px' }}>"A vida virou um lixo"</h4>
                            <p style={{ margin: '0 0 15px 0', color: '#718096', fontSize: '13px' }}>Assista ao depoimento completo abaixo para liberar o percurso.</p>
                            
                            {/* Proporção 16:9 Fluida para o Vídeo */}
                            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px', background: '#000' }}>
                                <iframe 
                                    id="player-youtube"
                                    src="https://www.youtube.com/embed/pvQr_6vrGEI?enablejsapi=1&rel=0" 
                                    title="Relato Real - Jogo do Tigrinho"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                    allowFullScreen
                                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                ></iframe>
                            </div>
                        </div>

                        {/* 📑 MENU RETRÁTIL (ACCORDION) OPCIONAL */}
                        <div style={{ marginBottom: '25px' }}>
                            <button 
                                onClick={() => setMostrarOutrosRelatos(!mostrarOutrosRelatos)}
                                style={{ background: 'none', border: 'none', color: '#3182ce', fontWeight: '600', fontSize: '14px', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '5px' }}
                            >
                                {mostrarOutrosRelatos ? '🔼 Ocultar relatos em texto adicionais' : '🔽 Quer ler outros relatos da mídia? (Opcional)'}
                            </button>

                            {mostrarOutrosRelatos && (
                                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                                    <div style={{ background: '#f8fafc', padding: '12px 15px', borderRadius: '8px', borderLeft: '4px solid #cbd5e0', fontSize: '13px' }}>
                                        <span style={{ fontSize: '10px', background: '#e2e8f0', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', color: '#4a5568' }}>Estadão</span>
                                        <p style={{ margin: '5px 0', color: '#4a5568', fontStyle: 'italic' }}>"Largou 6 faculdades e perdeu o emprego por vício em apostas."</p>
                                        <a href="https://www.estadao.com.br/educacao/jovem-conta-que-largou-6-faculdades-e-perdeu-emprego-por-vicio-em-apostas-vida-virou-um-lixo/" target="_blank" rel="noopener noreferrer" style={{ color: '#3182ce', textDecoration: 'none', fontSize: '12px' }}>Let reportagem completa →</a>
                                    </div>

                                    <div style={{ background: '#f8fafc', padding: '12px 15px', borderRadius: '8px', borderLeft: '4px solid #cbd5e0', fontSize: '13px' }}>
                                        <span style={{ fontSize: '10px', background: '#e2e8f0', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', color: '#4a5568' }}>Mangue Jornalismo</span>
                                        <p style={{ margin: '5px 0', color: '#4a5568', fontStyle: 'italic' }}>"Perdi meu apartamento por causa de jogos de azar online."</p>
                                        <a href="https://manguejornalismo.org/perdi-meu-apartamento-por-causa-de-jogos-de-azar-online-os-relatos-de-pessoas-em-aracaju-viciadas-em-apostas/" target="_blank" rel="noopener noreferrer" style={{ color: '#3182ce', textDecoration: 'none', fontSize: '12px' }}>Ler reportagem completa →</a>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 🔒 BOTÃO DE TRAVAMENTO INTELIGENTE */}
                        {!videoAssistido ? (
                            <div style={{ background: '#fff5f5', border: '1px solid #fed7d7', padding: '12px', borderRadius: '8px', color: '#c53030', fontSize: '13px', fontWeight: '500', textAlign: 'center' }}>
                                🔒 Assista ao vídeo completo até o final para desbloquear o Guia de Prevenção.
                            </div>
                        ) : (
                            <button 
                                className="btn-iniciar fade-in" 
                                onClick={onFinalizar} 
                                style={{ width: '100%', background: '#48bb78', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(72,187,120,0.3)' }}
                            >
                                Entrar no Guia de Prevenção e Investigar →
                            </button>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
};

export default MediacaoInicial;