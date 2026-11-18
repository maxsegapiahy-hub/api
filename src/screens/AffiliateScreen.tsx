import React, { useEffect, useState } from "react";
import {
  Award,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Copy,
  Gift,
  HeartPulse,
  Info,
  RefreshCw,
  Share2,
  Shield,
  Square,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { AffiliatePillarKey, BRAND_COLORS, isValidReferralCode } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";

const PILLAR_OPTIONS: {
  id: AffiliatePillarKey;
  title: string;
  body: string;
  color: string;
}[] = [
  {
    id: "maxseg",
    title: "MaxSeg",
    body: "Indicações de serviços de segurança",
    color: BRAND_COLORS.bordoLight,
  },
  {
    id: "max_saude",
    title: "Max Saúde",
    body: "Indicações de serviços de saúde",
    color: BRAND_COLORS.blue,
  },
  {
    id: "max_beneficios",
    title: "Max Benefícios",
    body: "Indicações do clube e parceiros",
    color: BRAND_COLORS.gold,
  },
];

export const AffiliateScreen: React.FC = () => {
  const {
    commissionBalance,
    affiliateLevels,
    affiliateAccount,
    affiliateReferrals,
    affiliateCommissions,
    failedAffiliateInvite,
    affiliateError,
    affiliateReferralError,
    registerAffiliate,
    registerAffiliateReferral,
    shareAffiliateInvite,
    resetAffiliateRegistrationMode,
    theme,
    isDarkMode,
    openPix,
    showToast,
  } = useMaxSeg();

  const [expandedLevel, setExpandedLevel] = useState<string | null>("n1");
  const [selectedPillars, setSelectedPillars] = useState<AffiliatePillarKey[]>([
    "maxseg",
    "max_saude",
    "max_beneficios",
  ]);
  const [referralCode, setReferralCode] = useState<string>("");
  const [referralPillar, setReferralPillar] = useState<AffiliatePillarKey>("maxseg");

  useEffect(() => {
    if (failedAffiliateInvite?.referralCode) {
      setReferralCode(failedAffiliateInvite.referralCode);
    }
    if (failedAffiliateInvite?.pillar) {
      setReferralPillar(failedAffiliateInvite.pillar);
    }
  }, [failedAffiliateInvite]);

  const togglePillarSelection = (id: AffiliatePillarKey) => {
    setSelectedPillars((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const renderPillarIcon = (id: AffiliatePillarKey) => {
    if (id === "maxseg") return <Shield className="w-[18px] h-[18px]" />;
    if (id === "max_saude") return <HeartPulse className="w-[18px] h-[18px]" />;
    return <Gift className="w-[18px] h-[18px]" />;
  };

  const handleCopyCode = (code: string) => {
    try {
      void navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    showToast(`Código ${code} copiado!`);
  };

  const isCodeReady = isValidReferralCode(referralCode);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div
            className="text-[12px] font-bold tracking-wider"
            style={{ color: BRAND_COLORS.gold }}
          >
            REDE DE AFILIADOS
          </div>
          <h1
            className="text-[19px] font-black mt-0.5"
            style={{ color: theme.textPrimary }}
          >
            Cadastro Único & 3 Pilares Max
          </h1>
          <p className="text-[11.5px] mt-0.5" style={{ color: theme.textMuted }}>
            Um único cadastro para atuar em MaxSeg, Max Saúde e Max Benefícios.
          </p>
        </div>

        {affiliateAccount && (
          <button
            type="button"
            onClick={resetAffiliateRegistrationMode}
            title="Simular fluxo de novo cadastro único"
            className="px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
            style={{
              backgroundColor: theme.panelSurface,
              border: `1px solid ${theme.border}`,
              color: theme.textMuted,
            }}
          >
            <RefreshCw className="w-3 h-3" />
            <span>Simular Cadastro</span>
          </button>
        )}
      </div>

      {/* Usar Código de Indicação (feature/affiliate-single-registration) */}
      <MaxCard>
        <div
          className="text-[11px] font-bold tracking-wider"
          style={{ color: BRAND_COLORS.gold }}
        >
          USAR CÓDIGO DE INDICAÇÃO
        </div>
        <p className="text-[12px] mt-1" style={{ color: theme.textMuted }}>
          Se alguém compartilhou um código com você, informe-o para registrar a indicação na sua conta.
        </p>

        <input
          type="text"
          value={referralCode}
          onChange={(e) =>
            setReferralCode(
              e.target.value
                .toUpperCase()
                .replace(/[^A-F0-9]/g, "")
                .slice(0, 12)
            )
          }
          placeholder="Código de indicação (12 caracteres)"
          maxLength={12}
          data-testid="referral_code_input"
          className="w-full mt-2.5 px-3 py-2.5 rounded-xl text-[13px] font-mono tracking-wider outline-none"
          style={{
            backgroundColor: theme.panelSurface,
            border: `1px solid ${theme.border}`,
            color: theme.textPrimary,
          }}
        />

        <div
          className="text-[11px] font-semibold mt-2.5 mb-1.5"
          style={{ color: theme.textMuted }}
        >
          Pilar da indicação
        </div>

        <div className="flex flex-wrap gap-2">
          {PILLAR_OPTIONS.map((option) => {
            const active = referralPillar === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setReferralPillar(option.id)}
                className="px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? BRAND_COLORS.gold : theme.panelSurface,
                  color: active ? "#080808" : theme.textMuted,
                  border: `1px solid ${active ? BRAND_COLORS.gold : theme.border}`,
                }}
              >
                {option.title}
              </button>
            );
          })}
        </div>

        {affiliateReferralError ? (
          <div className="text-[11.5px] font-semibold mt-2.5" style={{ color: BRAND_COLORS.red }}>
            {affiliateReferralError}
          </div>
        ) : null}

        <button
          type="button"
          disabled={!isCodeReady}
          onClick={() => registerAffiliateReferral(referralCode.trim(), referralPillar)}
          data-testid="register_referral_button"
          className="w-full mt-3 py-2.5 rounded-xl text-[12.5px] font-bold transition-transform active:scale-98 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: BRAND_COLORS.gold,
            color: "#080808",
          }}
        >
          Registrar indicação
        </button>
      </MaxCard>

      {/* Cadastro Único de Afiliado ou Painel do Afiliado Ativo */}
      {affiliateAccount ? (
        <>
          <MaxCard
            backgroundColor={isDarkMode ? "#131006" : `${BRAND_COLORS.goldLight}35`}
            borderColor={`${BRAND_COLORS.gold}80`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[10px] font-bold tracking-wider"
                style={{ color: BRAND_COLORS.gold }}
              >
                CADASTRO DE AFILIADO
              </span>
              <MaxPill
                text={
                  affiliateAccount.status === "active"
                    ? "ATIVO"
                    : affiliateAccount.status === "pending"
                    ? "PENDENTE"
                    : "SUSPENSO"
                }
                color={
                  affiliateAccount.status === "active"
                    ? BRAND_COLORS.success
                    : BRAND_COLORS.gold
                }
              />
            </div>

            <div
              className="text-[14px] font-bold mt-1"
              style={{ color: theme.textPrimary }}
            >
              Seu cadastro está{" "}
              {affiliateAccount.status === "active"
                ? "ativo"
                : affiliateAccount.status === "pending"
                ? "pendente"
                : "suspenso"}
            </div>

            <div className="text-[11px] mt-2" style={{ color: theme.textMuted }}>
              Código de indicação (12 caracteres hex)
            </div>

            <div className="flex items-center justify-between gap-2 mt-1">
              <span
                className="text-[22px] font-black font-mono tracking-wider select-all"
                style={{ color: BRAND_COLORS.gold }}
              >
                {affiliateAccount.referralCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(affiliateAccount.referralCode)}
                className="px-3 py-1.5 rounded-lg text-[11.5px] font-bold flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: `${BRAND_COLORS.gold}22`,
                  color: BRAND_COLORS.gold,
                }}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </button>
            </div>

            <div className="space-y-2 mt-3">
              {affiliateAccount.pillars.map((pillar) => {
                const title =
                  PILLAR_OPTIONS.find((opt) => opt.id === pillar)?.title ?? pillar;
                return (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => shareAffiliateInvite(pillar)}
                    className="w-full py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-[12px] font-bold transition-transform active:scale-98 cursor-pointer"
                    style={{
                      backgroundColor: BRAND_COLORS.gold,
                      color: "#080808",
                    }}
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Compartilhar convite · {title}</span>
                  </button>
                );
              })}
            </div>
          </MaxCard>

          {/* Pilares Vinculados */}
          <MaxCard>
            <div
              className="text-[11px] font-bold tracking-wider mb-2.5"
              style={{ color: BRAND_COLORS.gold }}
            >
              PILARES VINCULADOS
            </div>
            <div className="space-y-2.5">
              {PILLAR_OPTIONS.map((option) => {
                const active = affiliateAccount.pillars.includes(option.id);
                return (
                  <div
                    key={option.id}
                    className="flex items-center justify-between gap-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MaxIconBox color={option.color} size={36}>
                        {renderPillarIcon(option.id)}
                      </MaxIconBox>
                      <div className="min-w-0">
                        <div
                          className="text-[13px] font-bold"
                          style={{ color: theme.textPrimary }}
                        >
                          {option.title}
                        </div>
                        <div
                          className="text-[11px] truncate"
                          style={{ color: theme.textMuted }}
                        >
                          {option.body}
                        </div>
                      </div>
                    </div>

                    {active ? (
                      <MaxPill text="ATIVO" color={BRAND_COLORS.success} />
                    ) : (
                      <button
                        type="button"
                        onClick={() => registerAffiliate([option.id])}
                        className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: `${option.color}22`,
                          color: option.color,
                        }}
                      >
                        + VINCULAR
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </MaxCard>

          {/* Indicações Registradas */}
          <MaxCard>
            <div
              className="text-[11px] font-bold tracking-wider mb-2.5"
              style={{ color: BRAND_COLORS.gold }}
            >
              INDICAÇÕES REGISTRADAS
            </div>
            {affiliateReferrals.length === 0 ? (
              <div className="text-[12px]" style={{ color: theme.textMuted }}>
                Nenhuma indicação registrada até o momento.
              </div>
            ) : (
              <div className="space-y-2.5">
                {affiliateReferrals.map((item) => {
                  const pillarTitle =
                    PILLAR_OPTIONS.find((opt) => opt.id === item.pillar)?.title ??
                    item.pillar;
                  const statusColor =
                    item.status === "qualified"
                      ? BRAND_COLORS.success
                      : item.status === "rejected"
                      ? BRAND_COLORS.red
                      : theme.textMuted;
                  const statusLabel =
                    item.status === "qualified"
                      ? "QUALIFICADA"
                      : item.status === "rejected"
                      ? "REJEITADA"
                      : "REGISTRADA";
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2.5 py-1"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <MaxIconBox color={BRAND_COLORS.gold} size={34}>
                          <UserPlus className="w-4 h-4" />
                        </MaxIconBox>
                        <div>
                          <div
                            className="text-[12.5px] font-bold"
                            style={{ color: theme.textPrimary }}
                          >
                            {pillarTitle}
                          </div>
                          <div
                            className="text-[11px]"
                            style={{ color: theme.textMuted }}
                          >
                            {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                          </div>
                        </div>
                      </div>
                      <MaxPill text={statusLabel} color={statusColor} />
                    </div>
                  );
                })}
              </div>
            )}
          </MaxCard>

          {/* Histórico de Comissões */}
          <MaxCard>
            <div
              className="text-[11px] font-bold tracking-wider mb-2.5"
              style={{ color: BRAND_COLORS.gold }}
            >
              HISTÓRICO DE COMISSÕES
            </div>
            {affiliateCommissions.length === 0 ? (
              <div className="text-[12px]" style={{ color: theme.textMuted }}>
                Nenhuma comissão lançada. Os valores aparecerão quando houver lançamentos confirmados.
              </div>
            ) : (
              <div className="space-y-2.5">
                {affiliateCommissions.map((item) => {
                  const pillarTitle =
                    PILLAR_OPTIONS.find((opt) => opt.id === item.pillar)?.title ??
                    item.pillar;
                  const statusColor =
                    item.status === "paid"
                      ? BRAND_COLORS.success
                      : item.status === "approved"
                      ? BRAND_COLORS.blue
                      : item.status === "canceled"
                      ? BRAND_COLORS.red
                      : theme.textMuted;
                  const statusLabel =
                    item.status === "paid"
                      ? "PAGA"
                      : item.status === "approved"
                      ? "APROVADA"
                      : item.status === "canceled"
                      ? "CANCELADA"
                      : "PENDENTE";
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2.5 py-1"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <MaxIconBox color={BRAND_COLORS.gold} size={34}>
                          <Wallet className="w-4 h-4" />
                        </MaxIconBox>
                        <div className="min-w-0">
                          <div
                            className="text-[12.5px] font-bold"
                            style={{ color: theme.textPrimary }}
                          >
                            {pillarTitle}
                          </div>
                          <div
                            className="text-[10.5px] truncate"
                            style={{ color: theme.textMuted }}
                          >
                            {item.sourceReference} ·{" "}
                            {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                          </div>
                          <div
                            className="text-[11.5px] font-bold tabular-nums"
                            style={{ color: BRAND_COLORS.gold }}
                          >
                            {(item.amountCents / 100).toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                            })}
                          </div>
                        </div>
                      </div>
                      <MaxPill text={statusLabel} color={statusColor} />
                    </div>
                  );
                })}
              </div>
            )}
          </MaxCard>
        </>
      ) : (
        <MaxCard>
          <div className="flex items-center gap-2.5 mb-2">
            <MaxIconBox color={BRAND_COLORS.gold} size={38}>
              <Users className="w-5 h-5" />
            </MaxIconBox>
            <div>
              <div
                className="text-[14px] font-bold"
                style={{ color: theme.textPrimary }}
              >
                Faça seu cadastro de afiliado
              </div>
              <div className="text-[11.5px]" style={{ color: theme.textMuted }}>
                Escolha um ou mais pilares. Você terá um único cadastro e poderá vincular os demais depois.
              </div>
            </div>
          </div>

          <div className="space-y-2.5 mt-3">
            {PILLAR_OPTIONS.map((option) => {
              const active = selectedPillars.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => togglePillarSelection(option.id)}
                  className="w-full p-3 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: theme.panelSurface,
                    border: `1px solid ${active ? option.color : theme.border}`,
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MaxIconBox color={option.color} size={36}>
                      {renderPillarIcon(option.id)}
                    </MaxIconBox>
                    <div>
                      <div
                        className="text-[13px] font-bold"
                        style={{ color: theme.textPrimary }}
                      >
                        {option.title}
                      </div>
                      <div
                        className="text-[11px]"
                        style={{ color: theme.textMuted }}
                      >
                        {option.body}
                      </div>
                    </div>
                  </div>
                  {active ? (
                    <CheckSquare
                      className="w-5 h-5 shrink-0"
                      style={{ color: BRAND_COLORS.gold }}
                    />
                  ) : (
                    <Square
                      className="w-5 h-5 shrink-0"
                      style={{ color: theme.textMuted }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {affiliateError ? (
            <div
              className="text-[11.5px] font-semibold mt-2.5"
              style={{ color: BRAND_COLORS.red }}
            >
              {affiliateError}
            </div>
          ) : null}

          <button
            type="button"
            disabled={selectedPillars.length === 0}
            onClick={() => registerAffiliate(selectedPillars)}
            data-testid="create_single_affiliate_button"
            className="w-full mt-4 py-2.5 rounded-xl text-[12.5px] font-bold transition-transform active:scale-98 cursor-pointer disabled:opacity-50"
            style={{
              backgroundColor: BRAND_COLORS.gold,
              color: "#080808",
            }}
          >
            Criar cadastro único
          </button>
        </MaxCard>
      )}

      {/* Commission Balance Card */}
      <MaxCard
        backgroundColor={isDarkMode ? "#16090D" : `${BRAND_COLORS.bordoLight}14`}
        borderColor={`${BRAND_COLORS.bordoLight}99`}
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <div
              className="text-[10px] font-bold tracking-wider"
              style={{ color: theme.textMuted }}
            >
              SALDO DISPONÍVEL
            </div>
            <div
              className="text-[28px] font-black tabular-nums mt-0.5"
              style={{ color: BRAND_COLORS.gold }}
            >
              R$ {commissionBalance.toFixed(2).replace(".", ",")}
            </div>
            <div
              className="text-[11px] font-medium mt-0.5"
              style={{ color: BRAND_COLORS.success }}
            >
              + R$ 380,00 de adesões este mês
            </div>
          </div>

          <button
            type="button"
            onClick={openPix}
            data-testid="withdraw_pix_button"
            className="px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-[12px] font-bold transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: BRAND_COLORS.gold,
              color: "#080808",
            }}
          >
            <Wallet className="w-4 h-4" />
            <span>Sacar PIX</span>
          </button>
        </div>
      </MaxCard>

      {/* Leader Rank & Progress */}
      <MaxCard>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <MaxIconBox color={BRAND_COLORS.gold} size={36}>
              <Award className="w-5 h-5" />
            </MaxIconBox>
            <div>
              <div
                className="text-[14px] font-bold"
                style={{ color: theme.textPrimary }}
              >
                Líder Prata
              </div>
              <div
                className="text-[11px]"
                style={{ color: theme.textMuted }}
              >
                Próximo nível: Supervisor Ouro
              </div>
            </div>
          </div>

          <MaxPill text="46% CONCLUÍDO" color={BRAND_COLORS.gold} />
        </div>

        <div
          className="w-full h-2 rounded-full overflow-hidden mt-3"
          style={{ backgroundColor: isDarkMode ? "#242424" : "#E2E8F0" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: "46%",
              backgroundColor: BRAND_COLORS.gold,
            }}
          />
        </div>

        <div
          className="text-[10.5px] mt-2"
          style={{ color: theme.textMuted }}
        >
          Faltam 4 adesões diretas para atingir o bônus de Supervisor.
        </div>
      </MaxCard>

      {/* Unilevel Tree Header */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span
            className="text-[11px] font-bold tracking-wider"
            style={{ color: theme.textMuted }}
          >
            REDE UNILEVEL (3 NÍVEIS)
          </span>
          <span
            className="text-[11px] font-semibold"
            style={{ color: BRAND_COLORS.gold }}
          >
            Total: 28 membros
          </span>
        </div>

        <div className="space-y-3">
          {affiliateLevels.map((level) => {
            const isExpanded = expandedLevel === level.id;
            return (
              <MaxCard
                key={level.id}
                borderColor={isExpanded ? `${level.color}80` : theme.border}
                onClick={() =>
                  setExpandedLevel(isExpanded ? null : level.id)
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: level.color }}
                    />
                    <div className="min-w-0">
                      <div
                        className="text-[13px] font-bold truncate"
                        style={{ color: theme.textPrimary }}
                      >
                        {level.title}
                      </div>
                      <div
                        className="text-[11px]"
                        style={{ color: theme.textMuted }}
                      >
                        {level.people}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className="text-[12px] font-bold tabular-nums"
                      style={{ color: BRAND_COLORS.gold }}
                    >
                      {level.value}
                    </span>
                    {isExpanded ? (
                      <ChevronUp
                        className="w-[18px] h-[18px]"
                        style={{ color: theme.textMuted }}
                      />
                    ) : (
                      <ChevronDown
                        className="w-[18px] h-[18px]"
                        style={{ color: theme.textMuted }}
                      />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div
                    className="mt-3 pt-2.5 border-t space-y-1.5"
                    style={{ borderColor: theme.border }}
                  >
                    {level.members.map((member) => {
                      const [memberName, memberBonus] = member.split(" · ");
                      return (
                        <div
                          key={member}
                          className="flex items-center justify-between text-[11.5px]"
                        >
                          <span style={{ color: theme.textPrimary }}>
                            {memberName}
                          </span>
                          <span
                            className="font-bold tabular-nums"
                            style={{ color: BRAND_COLORS.success }}
                          >
                            {memberBonus}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </MaxCard>
            );
          })}
        </div>
      </div>

      {/* Info strip from feature/affiliate-single-registration */}
      <div
        className="w-full rounded-[14px] p-3 flex items-start gap-2.5"
        style={{
          backgroundColor: theme.panelSurface,
          border: `1px solid ${theme.border}`,
        }}
      >
        <Info
          className="w-4 h-4 shrink-0 mt-0.5"
          style={{ color: BRAND_COLORS.gold }}
        />
        <span className="text-[11px]" style={{ color: theme.textMuted }}>
          O cadastro único vincula seu código hexadecimal de 12 caracteres aos três pilares Max (MaxSeg, Max Saúde e Max Benefícios) com validade de convite de 7 dias.
        </span>
      </div>
    </div>
  );
};
