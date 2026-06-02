import "./Introducao.css";

function Introducao({ onIniciar }) {
  return (
    <div className="intro-container">
      <div className="intro-content">
        
        {/* Título Alinhado com a nova Identidade */}
        <h1>Consciência Digital: O Que Existe por Trás do Jogo</h1>

        <div className="intro-about">
          <p className="intro-desc">
            Este é um <strong>Recurso Educacional Digital (RED)</strong> desenvolvido como um guia interativo para estudantes e jovens adultos. 
            O objetivo é desmistificar o funcionamento dos cassinos online através da análise técnica e científico.
          </p>
        </div>

        {/* 🎯 O QUE É E PARA QUEM? */}
        <div className="intro-section">
          <h2>🔍 Sobre o Projeto</h2>
          <p>
            Trata-se de uma jornada de conscientização dividida em módulos teóricos e práticos. 
            Foi projetado para quem deseja entender a lógica dos algoritmos de apostas e os mecanismos psicológicos que levam à dependência (ludopatia).
          </p>
        </div>

        {/* 🎯 OBJETIVOS ESPECÍFICOS */}
        <div className="intro-section">
          <h2>🎯 Objetivos do Experimento</h2>
          <ul>
            <li><strong> Desconstruir a "Sorte":</strong> Compreender como o PRNG (Gerador de Números Pseudoaleatórios) garante o lucro da casa.</li>
            <li><strong> Simulação Crítica:</strong> Vivenciar a mecânica das apostas em um ambiente controlado e sem risco financeiro.</li>
            <li><strong> Autopercepção:</strong> Monitorar suas reações emocionais diante de ganhos e perdas simuladas.</li>
            <li><strong> Proteção e Apoio:</strong> Conhecer canais de ajuda e entender os direitos do cidadão no ambiente digital.</li>
          </ul>
        </div>

        {/* 🧠 O QUE OBSERVAR (A "Tarefa" do Aluno) */}
        <div className="intro-section instruction-box">
          <h2>🧠 Sua missão como observador</h2>
          <p>Enquanto navega, questione-se:</p>
          <ul>
            <li>"Eu sinto vontade de clicar novamente após uma perda?"</li>
            <li>"O sistema parece estar 'quase' me deixando ganhar?"</li>
            <li>"Como minha mente tenta criar padrões em resultados que são puramente matemáticos?"</li>
          </ul>
        </div>

        {/* ⚠️ ALERTA ÉTICO */}
        <div className="intro-alert">
          <h3>⚠️ Aviso Importante</h3>
          <p>
            Este ambiente reproduz fielmente as estratégias de retenção de usuários usadas por plataformas reais. 
            <strong> O intuito é puramente didático: não incentivamos, em hipótese alguma, a prática de apostas.</strong>
          </p>
        </div>

        <button className="btn-iniciar" onClick={onIniciar}>
          Entrar no Modo Experimento →
        </button>

      </div>
    </div>
  );
}

export default Introducao;