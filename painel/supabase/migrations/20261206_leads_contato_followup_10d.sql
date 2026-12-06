-- =============================================================================
-- Lumivo Web · Painel · Migração: contato do lead + follow-up de 10 dias
-- Rode DEPOIS das migrações anteriores. Idempotente; não apaga nada.
-- =============================================================================

-- WhatsApp e link do Google Maps no lead (opcionais)
alter table public.leads add column if not exists whatsapp text;
alter table public.leads add column if not exists maps_url text;

alter table public.leads drop constraint if exists leads_whatsapp_check;
alter table public.leads add constraint leads_whatsapp_check
  check (whatsapp is null or char_length(whatsapp) <= 40);

-- Só links http(s), para nunca virar um link perigoso no card
alter table public.leads drop constraint if exists leads_maps_url_check;
alter table public.leads add constraint leads_maps_url_check
  check (maps_url is null or (maps_url ~* '^https?://' and char_length(maps_url) <= 2000));

-- Novo tipo de follow-up: 10 dias após o primeiro contato, sem resposta
alter table public.followups drop constraint if exists followups_tipo_check;
alter table public.followups add constraint followups_tipo_check
  check (tipo in ('followup_2du','followup_10d','retomada','pos_venda','outro'));
