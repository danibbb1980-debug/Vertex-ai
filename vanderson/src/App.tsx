import { useEffect, useRef, useState } from 'react';
import { scroll } from 'motion';
import { CONFIG, wa, enderecoLinha } from './config';
import { FAQ } from './faq';
import { Monograma, LogoCompleto } from './components/marca';
import { Fita, Titulo, BotaoWhats, IconeWhats } from './components/ui';
import { Agendar } from './sections/Agendar';

const P = CONFIG.profissional;
const S = CONFIG.secoes;
const credencial = [P.titulo, P.registro].filter(Boolean).join(' · ');

const LINKS = [
  { href: '#atendimento', rotulo: 'Atendimento', on: S.atendimento && CONFIG.atendimentos.length > 0 },
  { href: '#avaliacoes', rotulo: 'Avaliações', on: S.avaliacoes && CONFIG.avaliacoes.length > 0 },
  { href: '#sobre', rotulo: 'Sobre', on: S.sobre },
  { href: '#duvidas', rotulo: 'Dúvidas', on: S.duvidas && FAQ.length > 0 },
  { href: '#contato', rotulo: 'Contato', on: S.contato },
].filter((l) => l.on);

function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [aberto]);
  return (
    <header className={`topo ${rolou ? 'rolou' : ''} ${aberto ? 'aberto' : ''}`}>
      {CONFIG.rascunho && <p className="rascunho">Rascunho para avaliação. Informações sujeitas a confirmação.</p>}
      <div className="topo-barra">
        <a href="#inicio" className="topo-marca">
          <Monograma tom="claro" className="topo-mono" />
          <span className="topo-nome">{P.nome}<small>{P.titulo}</small></span>
        </a>
        <nav aria-label="Principal" className="topo-nav">
          <ul>{LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.rotulo}</a></li>)}</ul>
        </nav>
        <a className="btn btn-ouro btn-sm topo-cta" href={S.agendar ? '#agendar' : wa()} {...(S.agendar ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>Agendar consulta</a>
        <button className="topo-menu" aria-expanded={aberto} aria-controls="menu-celular" onClick={() => setAberto((a) => !a)}>
          <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="hamb" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <nav id="menu-celular" className="menu-cel" aria-label="Menu" hidden={!aberto}>
        <ul>
          {LINKS.map((l) => <li key={l.href}><a href={l.href} onClick={() => setAberto(false)}>{l.rotulo}</a></li>)}
          {S.agendar && <li><a href="#agendar" onClick={() => setAberto(false)}>Solicitar consulta</a></li>}
        </ul>
        <BotaoWhats texto="Agendar pelo WhatsApp" />
      </nav>
    </header>
  );
}

function Hero() {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(t); }, []);
  return (
    <section id="inicio" className={`hero ${P.foto ? 'com-foto' : 'sem-foto'}`} aria-labelledby="h1">
      <div className="hero-grade">
        <div className="hero-texto">
          <p className="hero-sobre">Nutrição esportiva · clínica · estética · Contagem - MG</p>
          <h1 id="h1" className="hero-nome">{P.nome}</h1>
          <p className="hero-cred">{credencial}</p>
          <p className="hero-sub">Avaliação, plano alimentar e acompanhamento para quem treina e para quem quer reorganizar a alimentação. Consulta presencial em Contagem ou online.</p>
          <div className="hero-acoes">
            <BotaoWhats texto="Agendar consulta pelo WhatsApp" />
            {S.atendimento && <a className="btn btn-linha" href="#atendimento">Conhecer o atendimento</a>}
          </div>
        </div>
        {P.foto ? (
          <figure className="hero-foto">
            <div className="hero-painel" aria-hidden="true"><Monograma tom="claro" className="hero-marca-agua" /></div>
            <picture>
              {P.fotoPequena && <source media="(max-width: 640px)" srcSet={P.fotoPequena} type="image/webp" />}
              <img src={P.foto} width={P.fotoLargura} height={P.fotoAltura} alt={`${P.nome}, nutricionista, de óculos e blazer cinza`} fetchPriority="high" decoding="async" />
            </picture>
          </figure>
        ) : (
          <div className="hero-logo"><LogoCompleto /></div>
        )}
      </div>
      <div className="hero-fita">
        <Fita marcas={72} destaque={23} ligada={on} passo={20} altura={64} atraso={20} className="fita-hero" />
      </div>
    </section>
  );
}

function Atendimento() {
  return (
    <section id="atendimento" className="sec atendimento" aria-labelledby="t-atend">
      <div className="lateral">
        <div className="lateral-fixa">
          <Titulo id="t-atend" linhas={['Atendimento']} />
          <p className="intro">Consulta presencial no Eldorado, em Contagem, ou online, de onde você estiver.</p>
        </div>
        <div>
          <ul className="lista-ed">
            {CONFIG.atendimentos.map((a) => (
              <li key={a.nome}>
                <h3>{a.nome}</h3>
                <p className="modo">{a.modo}</p>
                <p>{a.texto}</p>
              </li>
            ))}
          </ul>
          <div className="fecho">
            <p>Cada pessoa é avaliada individualmente.</p>
            <BotaoWhats texto="Agendar pelo WhatsApp" variante="linha" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Avaliacoes() {
  return (
    <section id="avaliacoes" className="sec avaliacoes escuro" aria-labelledby="t-aval">
      <div className="textura-fita" aria-hidden="true" />
      <div className="aval-cab">
        <Titulo id="t-aval" linhas={['Antes do plano,', 'a medida.']} claro />
        <p className="intro">As avaliações mostram de onde você parte. É com elas que o plano é calculado e que o acompanhamento compara uma consulta com a outra.</p>
      </div>
      <dl className="aval-lista">
        {CONFIG.avaliacoes.map((a) => (
          <div key={a.nome} className="aval-item">
            <dt>{a.nome}</dt>
            <dd>{a.texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Sobre() {
  const exp = CONFIG.exibirExperiencia ? CONFIG.experiencia : [];
  return (
    <section id="sobre" className="sec sobre" aria-labelledby="t-sobre">
      <div className="sobre-grade">
        <div className="sobre-logo"><LogoCompleto /></div>
        <div className="sobre-texto">
          <Titulo id="t-sobre" linhas={['Sobre']} />
          <p className="sobre-nome">{P.nome}, {P.titulo.toLowerCase()}{P.registro ? `, ${P.registro}` : ''}.</p>
          <p>Atende em nutrição clínica, esportiva e aplicada à estética. O trabalho começa pela avaliação: entender a rotina, o treino e o corpo de cada pessoa antes de escrever o plano.</p>
          <dl className="fichas">
            {P.formacao && <div><dt>Formação</dt><dd>Nutrição, {P.formacao}</dd></div>}
            {CONFIG.areas.length > 0 && <div><dt>Áreas</dt><dd>{CONFIG.areas.join(', ')}</dd></div>}
            {exp.length > 0 && <div><dt>Experiência</dt><dd><ul>{exp.map((e) => <li key={e.local}>{e.local} ({e.ano})</li>)}</ul></dd></div>}
          </dl>
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const ref = useRef<HTMLOListElement>(null);
  const prog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, bar = prog.current;
    if (!el || !bar) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { bar.style.transform = 'none'; return; }
    // a fita da linha do tempo acompanha a leitura (só transform)
    return scroll((p: number) => { bar.style.transform = `scaleY(${p})`; }, { target: el, offset: ['start 75%', 'end 55%'] });
  }, []);
  return (
    <section id="como-funciona" className="sec como" aria-labelledby="t-como">
      <div className="lateral">
        <div className="lateral-fixa">
          <Titulo id="t-como" linhas={['Como funciona']} />
          <p className="intro">As etapas variam conforme cada pessoa.</p>
        </div>
        <div className="linha-tempo">
          <div className="lt-trilho" aria-hidden="true">
            <div className="lt-prog" ref={prog} />
          </div>
        <ol ref={ref}>
          {CONFIG.etapas.map((e, i) => (
            <li key={e.titulo}>
              <span className="lt-num" aria-hidden="true">{i + 1}</span>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

function Contato() {
  const e = CONFIG.endereco;
  const horarios = CONFIG.horarios.filter((h) => h.dias);
  return (
    <section id="contato" className="sec contato" aria-labelledby="t-contato">
      <Titulo id="t-contato" linhas={['Onde e quando']} />
      <div className="contato-grade">
        <div className="cartao-end">
          <h3>Consultório</h3>
          <address>
            {e.rua}<br />{e.bairro}, {e.cidade} - {e.uf}<br />{e.cep && <>CEP {e.cep}</>}
          </address>
          <p className="online">Atendimento online disponível.</p>
          <div className="acoes">
            {e.mapa && <a className="btn btn-linha" href={e.mapa} target="_blank" rel="noopener noreferrer">Como chegar</a>}
          </div>
        </div>
        {horarios.length > 0 && (
          <div className="horarios">
            <h3>Horários</h3>
            <table>
              <tbody>
                {horarios.map((h) => (
                  <tr key={h.dias}><th scope="row">{h.dias}</th><td>{h.abre ? `${h.abre} às ${h.fecha}` : 'Fechado'}</td></tr>
                ))}
              </tbody>
            </table>
            {CONFIG.horariosNota && <p className="nota">{CONFIG.horariosNota}</p>}
          </div>
        )}
        <div className="canais">
          <h3>Contato</h3>
          <ul>
            <li><a href={wa()} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>{CONFIG.whatsappExibicao}</a></li>
            {CONFIG.instagram.url && <li><a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer"><span>Instagram</span>{CONFIG.instagram.usuario}</a></li>}
            {CONFIG.email && <li><a href={`mailto:${CONFIG.email}`}><span>E-mail</span>{CONFIG.email}</a></li>}
          </ul>
          <BotaoWhats texto="Agendar pelo WhatsApp" />
        </div>
      </div>
    </section>
  );
}

function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="duvidas" className="sec duvidas" aria-labelledby="t-duv">
      <div className="lateral">
        <div className="lateral-fixa">
          <Titulo id="t-duv" linhas={['Dúvidas', 'frequentes']} />
        </div>
        <div className="acordeao">
          {FAQ.map((f, i) => {
            const on = aberta === i;
            return (
              <div className={`ac-item ${on ? 'on' : ''}`} key={f.p}>
                <h3>
                  <button id={`ac-b${i}`} aria-expanded={on} aria-controls={`ac-p${i}`} onClick={() => setAberta(on ? null : i)}>
                    <span>{f.p}</span><span className="ac-sinal" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`ac-p${i}`} role="region" aria-labelledby={`ac-b${i}`} className="ac-painel" hidden={!on}>
                  <p>{f.r}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section className="cta escuro" aria-labelledby="t-cta">
      <div className="cta-fita" aria-hidden="true" />
      <div className="cta-in">
        <h2 id="t-cta">O primeiro passo é uma avaliação.</h2>
        <div className="cta-acoes">
          <BotaoWhats texto="Agendar consulta pelo WhatsApp" />
          {CONFIG.instagram.url && <a className="btn btn-linha-clara" href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Ver no Instagram</a>}
          {S.agendar && <a className="link-claro" href="#agendar">ou use o formulário de consulta</a>}
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="rodape escuro">
      <div className="rodape-grade">
        <div className="rodape-marca">
          <Monograma tom="claro" className="rodape-mono" />
          <p><strong>{P.nome}</strong><br />{credencial}</p>
        </div>
        <address>{enderecoLinha()}<br />{CONFIG.endereco.cep && `CEP ${CONFIG.endereco.cep}`}</address>
        <ul>
          <li><a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp {CONFIG.whatsappExibicao}</a></li>
          {CONFIG.instagram.url && <li><a href={CONFIG.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {CONFIG.instagram.usuario}</a></li>}
          <li><a href="/privacidade.html">Privacidade</a></li>
        </ul>
      </div>
      <p className="rodape-aviso">Conteúdo informativo. Não substitui consulta. Cada pessoa é avaliada individualmente.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        {S.atendimento && CONFIG.atendimentos.length > 0 && <Atendimento />}
        {S.avaliacoes && CONFIG.avaliacoes.length > 0 && <Avaliacoes />}
        {S.sobre && <Sobre />}
        {S.comoFunciona && CONFIG.etapas.length > 0 && <ComoFunciona />}
        {S.contato && <Contato />}
        {S.duvidas && FAQ.length > 0 && <Duvidas />}
        {S.agendar && <Agendar />}
        {S.ctaFinal && <CtaFinal />}
      </main>
      <Rodape />
      <a className="whats-flutua" href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta pelo WhatsApp"><IconeWhats /></a>
      <div className="barra-cel">
        <a href={wa()} target="_blank" rel="noopener noreferrer"><IconeWhats className="btn-ico" />Agendar pelo WhatsApp</a>
      </div>
    </>
  );
}
