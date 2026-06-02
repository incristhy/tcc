import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { SimuladorContext } from "../../context/SimuladorContext";
import './Modulo4.css';


const Modulo4 = () => {

  const navigate = useNavigate();
  const { setModulo4Completo } = useContext(SimuladorContext);

  // Controla a exibição da tela de encerramento do guia
  const [jornadaConcluida, setJornadaConcluida] = useState(false);

  const finalizarTudo = () => {
    setModulo4Completo(true);
    localStorage.setItem("modulo4_concluido", "true");
    setJornadaConcluida(true); // Ativa o encerramento na tela
  };

  // 🏁 TELA DE ENCERRAMENTO DO GUIA
  if (jornadaConcluida) {
    return (
      <div className="modulo4-container finalizacao-tela fade-in">
        <div className="card-sucesso-final">
          <div className="escudo-animado">🛡️</div>
          <h2>Análise do Guia Concluída!</h2>
          <p className="subtitulo-sucesso">Você passou por todas as etapas da simulação crítica.</p>

          <div className="badge-protecao">
            👁️ Percepção Ativa & Alerta
          </div>

          <p className="texto-agradecimento">
            Agora que você desmistificou o funcionamento dos cassinos online, entendeu os riscos matemáticos e conheceu as regras, está muito mais preparado para não cair em propagandas enganosas e proteger a si mesmo e aos seus amigos.
          </p>

          <button className="botao-voltar-home" onClick={() => navigate("/")}>
            Voltar ao Painel Principal 🏠
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="modulo4-container modulo-page">

      <button className="btn-voltar" onClick={() => navigate("/")}>
        ← Voltar ao início
      </button>


      {/* HEADER */}
      <header className="modulo4-header">
        <h1>⚖️ Guia de Proteção <br></br></h1>
      </header>

      <p className="intro-text">
        O que você experimentou no simulador não é apenas um jogo de computador. No mundo real,
        existem leis, direitos e consequências que impactam diretamente o seu futuro.
      </p>

      {/* ⚠️ REGULAMENTAÇÃO */}
      {/* ⚠️ REGULAMENTAÇÃO */}
      <section className="secao-regulamentacao">
        <h2>⚠️ Plataformas: Regulamentadas vs Ilegais</h2>

        <p className="intro-text">
          No Brasil, apostas online passaram a ser regulamentadas recentemente.
          Nem todas as plataformas seguem a lei — e isso muda completamente o nível de proteção do jogador.
        </p>

        <div className="grid-regulacao">

          <div className="card-reg ok">
            <h3>✔ Regulamentadas</h3>
            <ul>
              <li>Autorizadas pelo governo brasileiro</li>
              <li>Devem seguir regras de transparência</li>
              <li>Possuem canais de reclamação oficiais</li>
              <li>Podem ser acionadas legalmente</li>
            </ul>

            <a
              href="https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas"
              target="_blank"
              rel="noopener noreferrer"
              className="link-oficial"
            >
              🔗 Ver regulamentação oficial
            </a>
          </div>

          <div className="card-reg danger">
            <h3>❌ Não regulamentadas</h3>
            <ul>
              <li>Operam fora da legislação brasileira</li>
              <li>Podem bloquear saques sem justificativa</li>
              <li>Não respondem a órgãos de defesa</li>
              <li>Podem sair do ar sem aviso</li>
            </ul>

            <a
              href="https://www.consumidor.gov.br/pages/principal/?1777763977643"
              target="_blank"
              rel="noopener noreferrer"
              className="link-oficial"
            >
              🔗 Saiba onde reclamar
            </a>
          </div>

        </div>

        <div className="alerta-reg">
          <p>
            🚨 <strong>Atenção:</strong> Mesmo em plataformas regulamentadas,
            o risco financeiro continua existindo. A regulamentação protege contra fraudes,
            mas não impede perdas.
          </p>
        </div>
      </section>

      {/* ⚖️ JURÍDICO */}
      {/* ⚖️ JURÍDICO - VERSÃO ROBUSTA */}
      <section className="secao-juridica">
        <div className="juridico-header">
          <h2>📂 Direitos e Ações Legais</h2>
          <p>O Código de Defesa do Consumidor e as novas leis de apostas protegem você contra abusos.</p>
        </div>

        <div className="grid-juridico">
          <div className="card-passo">
            <span className="numero">01</span>
            <h3>Preservação de Provas</h3>
            <p>O primeiro passo é técnico: capture prints das conversas com o suporte, histórico de depósitos, termos de uso da época e comprovantes de saques negados. Isso é a base de qualquer ação legal.</p>
          </div>

          <div className="card-passo">
            <span className="numero">02</span>
            <h3>Instâncias Administrativas</h3>
            <p>Antes de ir à justiça, formalize reclamações no <strong>Consumidor.gov</strong> e no <strong>Procon</strong> do seu estado. Empresas regulamentadas são obrigadas a responder nestes canais para manter suas licenças.</p>
          </div>

          <div className="card-passo">
            <span className="numero">03</span>
            <h3>Ação Judicial (JEC)</h3>
            <p>Para valores de até 40 salários mínimos, você pode recorrer ao Juizado Especial Cível. Se o valor for até 20 salários, nem precisa de advogado. É o caminho para reaver fundos retidos ilicitamente.</p>
          </div>

          <div className="card-passo">
            <span className="numero">04</span>
            <h3>Esfera Criminal</h3>
            <p>Se a plataforma desapareceu ou claramente operou um esquema de pirâmide, o Boletim de Ocorrência (preferencialmente na Delegacia de Crimes Cibernéticos) é essencial para investigação policial.</p>
          </div>
        </div>

        <div className="nota-informativa">
          <p>💡 <strong>Dica Legal:</strong> Verifique sempre se a empresa possui um representante legal no Brasil. Empresas sem sede no país são muito mais difíceis de acionar judicialmente.</p>
        </div>
      </section>
      {/* 🛠️ O QUE FAZER */}
      <section className="secao-acao">
        <h2>🛠️ Se você já perdeu dinheiro</h2>

        <ul>
          <li>Interrompa o uso da plataforma imediatamente</li>
          <li>Não tente recuperar o prejuízo com novas apostas</li>
          <li>Registre provas do ocorrido</li>
          <li>Busque ajuda financeira ou psicológica se necessário</li>
        </ul>
      </section>

      {/* 🚨 FINAL */}
      {/* 🚨 AVISO SIMPLES ANTES DA FINALIZAÇÃO */}
      <footer className="modulo4-footer">
        <div className="alerta-final-simples">
          <span>🚨</span>
          <p>
            Lembre-se:  O verdadeiro ganho é entender o truque e escolher não jogar.
          </p>
        </div>

        <button className="botao-concluir final" onClick={finalizarTudo}>
          Concluir Guia 
        </button>
      </footer>
    </div>
  );
};

export default Modulo4;