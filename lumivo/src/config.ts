/**
 * Todo o conteúdo do site vive aqui. Regra: campo vazio = bloco não renderiza.
 * Não inventar números, clientes, depoimentos ou promessas.
 */

export type Ilustracao = 'toggle' | 'switch' | 'caixas' | 'tipografia'
export type IconeMetodo = 'conversa' | 'rascunho' | 'ajustes' | 'publicacao'

export interface Projeto {
  nome: string
  tipo: string
  imagem: string
  url: string
  destaque: boolean
}

/**
 * ID do Pixel da Meta (só números, ex.: '123456789012345').
 * Vazio = o Pixel não carrega e nenhum evento é enviado.
 */
export const META_PIXEL_ID = '1857319625397839'

export const config = {
  site: {
    url: 'https://lumivoweb.com.br',
    titulo: 'Lumivo Web | Sites profissionais para todo o Brasil',
    descricao:
      'Sites profissionais para profissionais de saúde e negócios locais de todo o Brasil. Você vê o rascunho funcionando no celular e só paga se aprovar.',
    /** true = noindex em 3 camadas + faixa de rascunho visível */
    rascunho: false,
  },
  secoes: {
    projetos: false,
  },

  marca: {
    nome: 'Lumivo Web',
    tagline: 'Seu site pronto antes de você pagar.',
  },
  contato: {
    whatsapp: '5535984487206',
    whatsappExibicao: '(35) 98448-7206',
    instagram: '@lumivoweb',
    email: 'contato@lumivoweb.com.br',
    atendimento: 'Todo o Brasil, 100% online',
    sede: 'Sede em Poços de Caldas, MG',
    cnpj: '69.778.493/0001-91',
  },
  hero: {
    rotulo: 'Sites profissionais · Todo o Brasil',
    linhasTitulo: ['Veja seu site', 'pronto antes', 'de pagar.'],
    palavraEnfase: 'antes de pagar',
    texto:
      'Criamos o rascunho do seu site profissional, você vê funcionando no celular e só paga se aprovar. Pensado para o seu negócio, com contato direto pelo WhatsApp.',
    provas: [
      { rotulo: 'Rascunho primeiro', dado: 'você vê pronto, sem compromisso' },
      { rotulo: 'Pagamento depois', dado: 'só depois de aprovar' },
      { rotulo: 'Após publicar', dado: '30 dias de ajustes de texto e foto sem custo' },
    ],
    ctaPrincipal: 'Quero ver meu rascunho',
    ctaSecundario: 'Ver como funciona',
    microtexto: 'Sem compromisso · atendimento pelo WhatsApp',
  },
  conceito: {
    rotulo: '(00) Conceito',
    texto:
      'Site bonito é só o começo. A Lumivo cria páginas que passam confiança, aparecem no Google e levam o cliente direto para o seu WhatsApp. E você vê tudo pronto antes de decidir.',
  },
  processo: {
    rotulo: '(01) Para que serve',
    titulo: 'Cada página tem quatro trabalhos.',
    itens: [
      { numero: '01', titulo: 'Atrair', texto: 'SEO técnico e página rápida para ser encontrado.' },
      { numero: '02', titulo: 'Convencer', texto: 'Design e texto específicos para o seu serviço.' },
      { numero: '03', titulo: 'Converter', texto: 'Botão e formulário que abrem o WhatsApp.' },
      { numero: '04', titulo: 'Manter', texto: 'Ajustes de texto e foto sem custo nos primeiros 30 dias. Depois, a mensalidade cobre hospedagem, domínio e ajustes.' },
    ],
  },
  tecnologia: {
    rotulo: '(02) Tecnologia',
    titulo: 'Código feito à mão, rápido no celular.',
    texto:
      'Site leve, que abre rápido até no 4G. A hospedagem profissional está inclusa na mensalidade, e o SEO técnico básico já vem configurado.',
    itens: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Cloudflare Pages', 'WhatsApp'],
  },
  seletorDispositivo: {
    rotulo: '(03) Responsivo',
    titulo: 'telas, uma página',
    numeral: 3,
    texto:
      'Muita gente vai abrir o seu site pelo celular. Por isso cada página nasce pensada nas três telas ao mesmo tempo: o layout se reorganiza e o botão do WhatsApp fica sempre ao alcance.',
  },
  servicos: {
    rotulo: '(04) O que está incluído',
    titulo: 'O que você recebe',
    itens: [
      { numero: '01', titulo: 'Site profissional', texto: 'Completo, rápido e feito para o seu segmento.', ilustracao: 'toggle' },
      { numero: '02', titulo: 'Agendamento pelo WhatsApp', texto: 'Formulário com serviço, dia e horário que abre a conversa já preenchida.', ilustracao: 'switch' },
      { numero: '03', titulo: 'Pronto para o Google', texto: 'SEO técnico básico, sem promessa de posição.', ilustracao: 'caixas' },
      { numero: '04', titulo: 'Domínio no seu nome', texto: 'Você é dono do endereço: ele fica sempre registrado no seu nome.', ilustracao: 'tipografia' },
    ] as { numero: string; titulo: string; texto: string; ilustracao: Ilustracao }[],
  },
  metodo: {
    rotulo: '(05) Método',
    titulo: 'Da conversa ao site no ar',
    passos: [
      { titulo: 'Conversa', texto: 'Pelo WhatsApp: você manda logo, Instagram e Google Maps.', icone: 'conversa' },
      { titulo: 'Rascunho', texto: 'Você recebe o link do site funcionando, sem compromisso.', icone: 'rascunho' },
      { titulo: 'Ajustes', texto: 'Você pede os ajustes de texto e foto e nós fazemos nos primeiros 30 dias, sem custo.', icone: 'ajustes' },
      { titulo: 'Publicação', texto: 'Aprovou? Você paga em até 6x e o site vai ao ar no seu domínio.', icone: 'publicacao' },
    ] as { titulo: string; texto: string; icone: IconeMetodo }[],
  },
  /** Oferta: fonte única. Mesmo preço, ordem e redação em todo o site. */
  oferta: {
    rotulo: '(06) Investimento',
    titulo: 'Quanto custa',
    preco: 'R$797',
    precoCondicao: 'em até 6x, só depois de aprovar o rascunho',
    mensalidade: 'R$69 por mês a partir do 2º mês',
    blocos: [
      { titulo: 'Site', texto: 'Site completo por R$797, em até 6x. Você paga só depois de aprovar o rascunho.' },
      { titulo: 'Primeiros 30 dias', texto: 'Ajustes de texto e foto gratuitos.' },
      {
        titulo: 'Mensalidade',
        texto: 'A partir do 2º mês, R$69 por mês para manter o seu site no ar: hospedagem, domínio, suporte direto pelo WhatsApp e ajustes de texto e foto, quantas vezes precisar. Mudanças maiores, como uma página nova, a gente combina à parte. O domínio fica no seu nome.',
      },
    ],
    dominio: 'Se um dia quiser cancelar, o site sai do ar da nossa hospedagem e o domínio continua no seu nome. Para levar o site para outra hospedagem, entregamos os arquivos com instruções por uma taxa única de migração de R$150.',
  },
  faq: {
    rotulo: '(07) Perguntas',
    titulo: 'Perguntas frequentes',
    itens: [
      {
        pergunta: 'Quanto custa?',
        resposta: 'R$797, em até 6x, com pagamento só depois de aprovar. A partir do 2º mês, R$69 por mês para manter o site no ar, com hospedagem, domínio, suporte direto pelo WhatsApp e ajustes de texto e foto.',
      },
      {
        pergunta: 'O que a mensalidade inclui?',
        resposta: 'Manter o seu site no ar: hospedagem, domínio, suporte direto pelo WhatsApp e ajustes de texto e foto, quantas vezes precisar. Mudanças maiores, como uma página nova ou um redesign, a gente combina à parte.',
      },
      { pergunta: 'O domínio é meu?', resposta: 'Sim. O domínio fica sempre registrado no seu nome.' },
      {
        pergunta: 'Posso ver antes de pagar?',
        resposta: 'Sim. Fazemos um rascunho personalizado, sem compromisso, e o pagamento só acontece depois da sua aprovação.',
      },
      {
        pergunta: 'Posso cancelar?',
        resposta: 'Se um dia quiser cancelar, o site sai do ar da nossa hospedagem. O domínio continua no seu nome, e se você quiser levar o site para outra hospedagem, nós entregamos os arquivos com instruções por uma taxa única de migração de R$150.',
      },
    ],
  },
  projetos: [] as Projeto[],
  cta: {
    titulo: 'Quer ver o seu site pronto?',
    texto: 'Responda quatro perguntas rápidas. Eu monto o rascunho e te mando o link pelo WhatsApp. Você só decide depois de ver.',
    botao: 'Quero ver meu rascunho',
  },
  sobre: {
    rotulo: '(08) Sobre',
    // PEDRO: revise este texto; ele só usa fatos já confirmados.
    texto:
      'Sou o Pedro, da Lumivo. Crio sites para profissionais de saúde e negócios locais de todo o Brasil, com um combinado simples: você vê pronto antes de decidir.',
    foto: '', // vazio = sem foto
  },
  quiz: {
    areas: [
      'Saúde (fisioterapia, odontologia, psicologia, nutrição, outras)',
      'Estética e beleza',
      'Advocacia e serviços profissionais',
      'Comércio e alimentação',
      'Outra área',
    ],
    /** Opção que abre o campo "Qual?" */
    areaOutra: 'Outra área',
    temSite: ['Não tenho', 'Tenho, mas está desatualizado', 'Tenho e quero refazer'],
  },
}

export type Config = typeof config
