import { describe, expect, it } from "vitest";

import { CENTRAL_MAX_PROFILE, filterByCategory, formatSosCoordinates, getMaxAiReply, getSosPriority, getSosRetryDelayMs, isSosHoldComplete, SOS_MAX_ATTEMPTS, validateEmergencyContact, validateUserProfile } from "../shared/max-seg";
import { AFFILIATE_INVITE_TTL_MS, generateReferralCode12Hex, isAffiliateInvite, isValidReferralCode, parseAffiliateInvite } from "../src/data/models";

describe("Max Seg & Max Saúde", () => {
  it("filtra parceiros do Clube por categoria e preserva todos", () => {
    const partners = [
      { name: "Drogaria Central", category: "farmacia" },
      { name: "Posto Apiaí", category: "posto" },
    ];

    expect(filterByCategory(partners, "farmacia")).toEqual([partners[0]]);
    expect(filterByCategory(partners, "todos")).toEqual(partners);
  });

  it("só completa o SOS depois de dois segundos de pressão", () => {
    expect(isSosHoldComplete(1000, 2999)).toBe(false);
    expect(isSosHoldComplete(1000, 3000)).toBe(true);
    expect(isSosHoldComplete(1000, 2500, 1000)).toBe(true);
  });

  it("formata as coordenadas enviadas para a central", () => {
    expect(formatSosCoordinates(-24.5123456, -48.8421987)).toBe("-24.51235, -48.84220");
  });

  it("calcula backoff progressivo para até três tentativas", () => {
    expect(SOS_MAX_ATTEMPTS).toBe(3);
    expect(getSosRetryDelayMs(1)).toBe(800);
    expect(getSosRetryDelayMs(2)).toBe(1600);
    expect(getSosRetryDelayMs(3)).toBe(3200);
  });

  it("responde temas conhecidos com orientação contextual sem anunciar 24h ou prazo de resposta", () => {
    expect(getMaxAiReply("Quais descontos eu tenho?")).toContain("Clube Apiaí");

    const healthReply = getMaxAiReply("Preciso falar com um médico");
    expect(healthReply).toContain("(15) 98149-3143");
    expect(healthReply).not.toContain("24h");
    expect(healthReply).not.toContain("sem fila");

    const sosReply = getMaxAiReply("Como aciono o SOS?");
    expect(sosReply).toContain("modo de teste");
    expect(sosReply).toContain("(15) 98149-3143");
    expect(sosReply).not.toContain("24h");
  });

  it("mantém o perfil operacional provisório e offline da Central Max Apiahy", () => {
    expect(CENTRAL_MAX_PROFILE.name).toBe("Central Max Apiahy");
    expect(CENTRAL_MAX_PROFILE.phone).toBe("(15) 98149-3143");
    expect(CENTRAL_MAX_PROFILE.status).toBe("offline");
    expect(CENTRAL_MAX_PROFILE.availability).not.toMatch(/24\s*h|24 horas/i);
    expect(CENTRAL_MAX_PROFILE.responseTarget).not.toMatch(/3\s*minutos/i);
    expect(CENTRAL_MAX_PROFILE.channels).toContain("SOS em modo de teste com localização GPS");
    expect(CENTRAL_MAX_PROFILE.channels).toContain("Telefone provisório (15) 98149-3143");
    expect(CENTRAL_MAX_PROFILE.channels.join(" ")).not.toMatch(/whatsapp|153/i);
  });

  it("classifica o SOS por tipo de emergência", () => {
    expect(getSosPriority("fire").priority).toBe("critical");
    expect(getSosPriority("security").priority).toBe("critical");
    expect(getSosPriority("medical").priority).toBe("high");
    expect(getSosPriority("other").priority).toBe("medium");
  });

  it("valida nome, e-mail e telefone do cadastro", () => {
    expect(validateUserProfile({ name: "", email: "carlos@email.com", phone: "15999999999" })).toBe("Informe seu nome completo.");
    expect(validateUserProfile({ name: "Carlos", email: "email-invalido", phone: "15999999999" })).toBe("Informe um e-mail válido.");
    expect(validateUserProfile({ name: "Carlos", email: "carlos@email.com", phone: "123" })).toBe("Informe um telefone válido.");
    expect(validateUserProfile({ name: "Carlos Silva", email: "carlos@email.com", phone: "(15) 99999-9999" })).toBeNull();
    expect(validateUserProfile({ name: "Carlos Silva", email: "carlos@email.com", phone: "(15) 99999-9999", contacts: [{ name: "Ana", phone: "123", relationship: "Irmã" }] })).toContain("telefone");
    expect(validateEmergencyContact({ name: "Ana Silva", phone: "(15) 98888-7777", relationship: "Irmã" })).toBeNull();
    expect(validateUserProfile({ name: "Carlos Silva", email: "carlos@email.com", phone: "(15) 99999-9999", contacts: [{ name: "Ana Silva", phone: "15988887777", relationship: "Irmã", isPrimary: true }, { name: "João Silva", phone: "15977776666", relationship: "Pai", isPrimary: true }] })).toContain("apenas um");
    expect(validateUserProfile({ name: "Carlos Silva", email: "carlos@email.com", phone: "(15) 99999-9999", central: { name: "Central Max Apiahy", phone: "(15) 98149-3143" } })).toBeNull();
    expect(validateUserProfile({ name: "Carlos Silva", email: "carlos@email.com", phone: "(15) 99999-9999", contacts: [{ name: "Ana Silva", phone: "15988887777", relationship: "Irmã", isPrimary: true }, { name: "João Silva", phone: "15977776666", relationship: "Pai" }], central: { name: "Central Max Apiahy", phone: "(15) 98149-3143" } })).toBeNull();
  });

  it("valida código de indicação hexadecimal de 12 caracteres e convite com expiração de 7 dias (feature/affiliate-single-registration)", () => {
    const generated = generateReferralCode12Hex();
    expect(isValidReferralCode(generated)).toBe(true);
    expect(isValidReferralCode("8F4A2C91E0B7")).toBe(true);
    expect(isValidReferralCode("INVALID12345")).toBe(false);
    expect(isValidReferralCode("8F4A2C")).toBe(false);

    const parsed = parseAffiliateInvite("https://maxseg.app/?ref=8f4a2c91e0b7&pillar=max_saude");
    expect(parsed).not.toBeNull();
    expect(parsed?.referralCode).toBe("8F4A2C91E0B7");
    expect(parsed?.pillar).toBe("max_saude");

    // Expired invite (> 7 days)
    expect(
      isAffiliateInvite({
        referralCode: "8F4A2C91E0B7",
        pillar: "maxseg",
        capturedAt: Date.now() - AFFILIATE_INVITE_TTL_MS - 1000,
      })
    ).toBe(false);
  });
});
