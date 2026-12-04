import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { CONFIG, type Dia } from '../config';
import { Titulo, IconeWhats } from '../components/ui';

const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const br = (s: string) => s.split('-').reverse().join('/');

function blocos(data: string): string[] {
  if (!data) return [];
  const dia = parse(data).getDay() as Dia;
  const a = CONFIG.agenda[dia];
  if (!a) return [];
  const out: string[] = [];
  for (let h = a.inicio; h <= a.fim; h++) {
    if (CONFIG.almoco && h >= CONFIG.almoco.inicio && h < CONFIG.almoco.fim) continue;
    out.push(`${String(h).padStart(2, '0')}:00`);
  }
  return out;
}

type Erros = Partial<Record<'nome' | 'data' | 'hora', string>>;

export function Agendar() {
  const uid = useId();
  const [nome, setNome] = useState('');
  const [modalidade, setModalidade] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [obs, setObs] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [url, setUrl] = useState('');
  const [bloqueado, setBloqueado] = useState(false);
  const nomeRef = useRef<HTMLInputElement>(null);
  const dataRef = useRef<HTMLInputElement>(null);
  const horas = useMemo(() => blocos(data), [data]);
  const min = iso(hoje());

  function validarData(v: string): string | undefined {
    if (!v) return undefined;
    const d = parse(v);
    if (isNaN(d.getTime())) return 'Data inválida.';
    if (d < hoje()) return 'Escolha uma data a partir de hoje.';
    if (!CONFIG.agenda[d.getDay() as Dia]) return 'Dia sem atendimento, escolha outra data.';
    return undefined;
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e: Erros = {};
    if (nome.trim().length < 2) e.nome = 'Escreva seu nome.';
    const ed = validarData(data);
    if (ed) e.data = ed;
    if (hora && !horas.includes(hora)) e.hora = 'Escolha um horário da lista.';
    setErros(e);
    if (e.nome) { nomeRef.current?.focus(); return; }
    if (e.data) { dataRef.current?.focus(); return; }
    if (e.hora) return;
    const msg = [
      CONFIG.mensagens.formulario,
      `Nome: ${nome.trim()}`,
      `Modalidade: ${modalidade || 'a definir'}`,
      `Data preferida: ${data ? br(data) : 'a combinar'}`,
      `Horário preferido: ${hora || 'a combinar'}`,
      `Observações: ${obs.trim() || '-'}`,
    ].join('\n');
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    setUrl(link);
    const w = window.open(link, '_blank');
    if (w) w.opener = null; // equivalente a noopener, mas permite saber se o pop-up foi bloqueado
    setBloqueado(!w);
  }

  const err = (k: keyof Erros) => erros[k] ? { 'aria-invalid': true, 'aria-describedby': `${uid}-${k}-e` } : {};

  return (
    <section id="agendar" className="sec agendar" aria-labelledby="t-agendar">
      <div className="agendar-grade">
        <div className="agendar-texto">
          <p className="rotulo">Praticidade</p>
          <Titulo id="t-agendar" linhas={['Peça sua consulta', 'em poucos cliques.']} />
          <p>Escolha a modalidade e o dia e o horário que preferir. A solicitação chega ao Vanderson pelo WhatsApp, e o consultório confirma a disponibilidade.</p>
          <p className="aviso-fixo">O consultório confirma o dia e o horário pelo WhatsApp.</p>
        </div>

        <div className="form-cartao">
          {url ? (
            <div className="form-ok" role="status">
              <h3>Pronto!</h3>
              <p>Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem. O Vanderson confirma a disponibilidade.</p>
              {bloqueado && <p>O navegador não abriu a nova aba. <a href={url} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a></p>}
              {!bloqueado && <p className="peq">Não abriu? <a href={url} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a></p>}
              <button type="button" className="btn btn-linha" onClick={() => { setUrl(''); setBloqueado(false); }}>Fazer outra solicitação</button>
            </div>
          ) : (
            <form noValidate onSubmit={enviar}>
              <div className="campo">
                <label htmlFor={`${uid}-nome`}>Nome completo</label>
                <input ref={nomeRef} id={`${uid}-nome`} name="nome" autoComplete="name" required placeholder="Como devemos te chamar?" value={nome} onChange={(e) => { setNome(e.target.value); if (erros.nome) setErros((x) => ({ ...x, nome: undefined })); }} {...err('nome')} />
                <p className="erro" id={`${uid}-nome-e`} aria-live="polite">{erros.nome}</p>
              </div>
              <div className="campo">
                <label htmlFor={`${uid}-mod`}>Modalidade <span className="opc">(opcional)</span></label>
                <select id={`${uid}-mod`} name="modalidade" value={modalidade} onChange={(e) => setModalidade(e.target.value)}>
                  <option value="">Escolha uma opção</option>
                  {CONFIG.modalidades.map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="campo-par">
                <div className="campo">
                  <label htmlFor={`${uid}-data`}>Data preferida <span className="opc">(opcional)</span></label>
                  <input ref={dataRef} id={`${uid}-data`} type="date" name="data" min={min} value={data}
                    onChange={(e) => { setData(e.target.value); setHora(''); setErros((x) => ({ ...x, data: validarData(e.target.value) })); }} {...err('data')} />
                  <p className="erro" id={`${uid}-data-e`} aria-live="polite">{erros.data}</p>
                </div>
                <div className="campo">
                  <label htmlFor={`${uid}-hora`}>Horário preferido <span className="opc">(opcional)</span></label>
                  <select id={`${uid}-hora`} name="hora" value={hora} onChange={(e) => setHora(e.target.value)} disabled={!horas.length} {...err('hora')}>
                    <option value="">{data ? 'Escolha um horário' : 'Escolha a data primeiro'}</option>
                    {horas.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                  <p className="erro" id={`${uid}-hora-e`} aria-live="polite">{erros.hora}</p>
                </div>
              </div>
              <div className="campo">
                <label htmlFor={`${uid}-obs`}>Observações <span className="opc">(opcional)</span></label>
                <textarea id={`${uid}-obs`} name="obs" rows={3} maxLength={300} placeholder="Se quiser, conte o que você precisa." value={obs} onChange={(e) => setObs(e.target.value)} aria-describedby={`${uid}-obs-d`} />
                <p className="dica" id={`${uid}-obs-d`}>Não é preciso informar dados de saúde aqui. Conversamos com calma pelo WhatsApp. <span className="cont">{obs.length}/300</span></p>
              </div>
              <button type="submit" className="btn btn-ouro btn-largo"><IconeWhats className="btn-ico" />Enviar solicitação pelo WhatsApp</button>
              <p className="dica">Ao enviar, você abre uma conversa no WhatsApp com o Vanderson. Este site não guarda os dados digitados. Os horários são preferências, sujeitas à confirmação do consultório. <a href="/privacidade.html">Privacidade</a></p>
              <p className="dica">Este não é um canal de urgência.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
