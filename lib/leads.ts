/**
 * Ponto único de integração do formulário de pré-lançamento.
 *
 * HOJE: mock local (sem backend, conforme escopo da fase institucional).
 * AMANHÃ: trocar o corpo desta função por um fetch para CRM/API própria,
 *         mantendo a assinatura `submitLead(lead)` em todo o site.
 */

export type Lead = {
  nome: string;
  email: string;
  whatsapp: string;
  interesse: string;
};

export async function submitLead(lead: Lead): Promise<void> {
  // TODO(futuro): integrar com CRM/API quando disponível.
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (process.env.NODE_ENV !== "production") {
    console.info("[BAOBÁ] lead capturado (mock):", lead);
  }
}
