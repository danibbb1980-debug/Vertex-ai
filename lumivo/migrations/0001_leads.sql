-- Leads do formulário "Quero ver meu rascunho".
-- estagio: contato (passou da etapa do WhatsApp) < area < tem_site < enviado (tocou em "Enviar pelo WhatsApp")
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  negocio TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  instagram TEXT,
  cidade TEXT,
  maps TEXT,
  area TEXT,
  tem_site TEXT,
  estagio TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_leads_criado ON leads (criado_em);
CREATE INDEX IF NOT EXISTS idx_leads_ip ON leads (ip_hash, criado_em);
