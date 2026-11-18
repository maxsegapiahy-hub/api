export function filterByCategory<T extends { category: string }>(items: T[], category: string): T[] {
  return category === "todos" ? items : items.filter((item) => item.category === category);
}

export function isSosHoldComplete(startedAt: number, releasedAt: number, thresholdMs = 2000): boolean {
  return releasedAt - startedAt >= thresholdMs;
}

export function formatSosCoordinates(latitude: number, longitude: number): string {
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

export const SOS_MAX_ATTEMPTS = 3;

export const CENTRAL_MAX_PROFILE = {
  id: "central-max-apiahy",
  name: "Central Max Apiahy",
  city: "Apiaí · SP",
  phone: "(15) 98149-3143",
  service: "Proteção, saúde e SOS em modo de teste",
  availability: "Em implantação · telefone provisório (15) 98149-3143",
  responseTarget: "SOS em modo de teste · sem prazo de resposta anunciado",
  channels: [
    "SOS em modo de teste com localização GPS",
    "Telefone provisório (15) 98149-3143",
    "Acompanhamento do protocolo de teste no app",
  ],
  status: "offline" as const,
};

export type EmergencyType = "security" | "medical" | "fire" | "accident" | "other";
export type SosPriority = "low" | "medium" | "high" | "critical";

export const SOS_PRIORITY_RULES: Record<EmergencyType, { priority: SosPriority; label: string; explanation: string }> = {
  security: { priority: "critical", label: "Crítica", explanation: "Risco imediato à integridade ou segurança." },
  fire: { priority: "critical", label: "Crítica", explanation: "Incêndio ou risco de propagação exige despacho imediato." },
  medical: { priority: "high", label: "Alta", explanation: "Urgência de saúde com necessidade de pronta resposta." },
  accident: { priority: "high", label: "Alta", explanation: "Acidente pode exigir atendimento e isolamento do local." },
  other: { priority: "medium", label: "Média", explanation: "Ocorrência geral para triagem da Central." },
};

export function getSosPriority(type: EmergencyType) {
  return SOS_PRIORITY_RULES[type];
}

export function getSosRetryDelayMs(attempt: number): number {
  return Math.min(800 * 2 ** Math.max(attempt - 1, 0), 3200);
}

export type EmergencyContact = { name: string; phone: string; relationship: string; isPrimary?: boolean };
export type CentralContact = { name: string; phone: string };
export type UserProfileInput = { name: string; email: string; phone: string; contacts?: EmergencyContact[]; central?: CentralContact };

export function validateEmergencyContact(contact: EmergencyContact): string | null {
  if (contact.name.trim().length < 2) return "Informe o nome do contato de emergência.";
  if (contact.phone.replace(/\D/g, "").length < 10) return "Informe um telefone válido para o contato.";
  if (contact.relationship.trim().length < 2) return "Informe o parentesco ou relação.";
  return null;
}

export function validateUserProfile(profile: UserProfileInput): string | null {
  if (profile.name.trim().length < 2) return "Informe seu nome completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) return "Informe um e-mail válido.";
  if (profile.phone.replace(/\D/g, "").length < 10) return "Informe um telefone válido.";
  for (const contact of profile.contacts ?? []) {
    const contactError = validateEmergencyContact(contact);
    if (contactError) return contactError;
  }
  const primaryContacts = (profile.contacts ?? []).filter((contact) => contact.isPrimary).length;
  if (primaryContacts > 1) return "Defina apenas um contato principal.";
  if (profile.central && (profile.central.name.trim().length < 2 || profile.central.phone.replace(/\D/g, "").length < 3)) return "Informe um telefone válido para a Central Max.";
  return null;
}

export function getMaxAiReply(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes("desconto") || normalized.includes("clube") || normalized.includes("parceiro")) {
    return "Posso mostrar o Clube Apiaí com os parceiros e descontos ativos. Também é possível validar o benefício com o QR Code da sua carteira.";
  }
  if (normalized.includes("médico") || normalized.includes("saúde") || normalized.includes("consulta")) {
    return "O módulo Max Saúde está em implantação no aplicativo. Para orientações, ligue para o telefone provisório (15) 98149-3143.";
  }
  if (normalized.includes("sos") || normalized.includes("emergência")) {
    return "O botão SOS opera atualmente em modo de teste: mantenha pressionado por 2 segundos para simular o envio da localização. Para contato direto, utilize o telefone provisório (15) 98149-3143.";
  }
  return "Entendi. A Central Max está em implantação (modo de teste) pelo telefone provisório (15) 98149-3143. Também posso mostrar seus benefícios ou a rede de parceiros em Apiaí.";
}
