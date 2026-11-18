import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Car,
  Check,
  ChevronRight,
  DollarSign,
  HeartPulse,
  MapPin,
  Shield,
  Sparkles,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import {
  BRAND_COLORS,
  EMERGENCY_TYPE_LABELS,
  SOS_STATUS_INFO,
  SosAlert,
  SosStatusKey,
} from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";

const ActiveSosBanner: React.FC<{
  alert: SosAlert;
  onCancelClick: () => void;
}> = ({ alert, onCancelClick }) => {
  const { theme, isDarkMode } = useMaxSeg();
  const statusInfo = SOS_STATUS_INFO[alert.status];

  const steps: { status: SosStatusKey; label: string; stepIndex: number }[] = [
    { status: "RECEIVED", label: "Recebido", stepIndex: 1 },
    { status: "DISPATCHING", label: "Despachado", stepIndex: 2 },
    { status: "ENROUTE", label: "A caminho", stepIndex: 3 },
    { status: "ARRIVED", label: "No local", stepIndex: 4 },
  ];

  return (
    <div
      className="w-full rounded-2xl p-4"
      style={{
        backgroundColor: isDarkMode ? "#1D060A" : `${BRAND_COLORS.red}14`,
        border: `1.5px solid ${BRAND_COLORS.red}`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-full animate-pulse shrink-0"
            style={{ backgroundColor: BRAND_COLORS.red }}
          />
          <span
            className="text-[13px] font-black tracking-wider"
            style={{ color: BRAND_COLORS.red }}
          >
            ALERTA ATIVO: {alert.alertId}
          </span>
        </div>

        <MaxPill
          text={EMERGENCY_TYPE_LABELS[alert.emergencyType].toUpperCase()}
          color={BRAND_COLORS.red}
        />
      </div>

      <div className="mt-2.5">
        <div
          className="text-[14px] font-bold"
          style={{ color: theme.textPrimary }}
        >
          {statusInfo.title}
        </div>
        <div
          className="text-[11.5px] mt-0.5"
          style={{ color: theme.textMuted }}
        >
          {statusInfo.body}
        </div>
      </div>

      {/* Step Progression Bar */}
      <div className="grid grid-cols-4 gap-2 mt-3.5">
        {steps.map((step) => {
          const isPastOrCurrent = statusInfo.stepIndex >= step.stepIndex;
          return (
            <div key={step.status} className="flex flex-col items-center">
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isPastOrCurrent ? BRAND_COLORS.gold : theme.border,
                }}
              >
                {isPastOrCurrent && (
                  <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                )}
              </div>
              <span
                className={`text-[9px] mt-1 whitespace-nowrap ${
                  isPastOrCurrent ? "font-bold" : "font-normal"
                }`}
                style={{
                  color: isPastOrCurrent ? BRAND_COLORS.gold : theme.textMuted,
                }}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onCancelClick}
        className="w-full mt-3.5 py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 text-[12px] font-bold transition-transform active:scale-[0.99] cursor-pointer"
        style={{
          color: BRAND_COLORS.red,
          border: `1px solid ${BRAND_COLORS.red}`,
          backgroundColor: `${BRAND_COLORS.red}14`,
        }}
      >
        <X className="w-4 h-4" />
        <span>Cancelar alerta com segurança</span>
      </button>
    </div>
  );
};

export const HomeScreen: React.FC = () => {
  const {
    activeAlert,
    patrols,
    centralProfile,
    theme,
    isDarkMode,
    openSosPicker,
    openCancelSos,
    setTab,
    openAdmin,
    openAi,
  } = useMaxSeg();

  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!isHolding) {
      setHoldProgress(0);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(elapsed / 2000, 1);
      setHoldProgress(pct);
      if (pct >= 1) {
        setIsHolding(false);
        setHoldProgress(0);
        openSosPicker();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHolding, openSosPicker]);

  const statusColor =
    centralProfile.status === "online"
      ? BRAND_COLORS.success
      : centralProfile.status === "degraded"
      ? BRAND_COLORS.gold
      : BRAND_COLORS.red;

  const statusHeadline =
    centralProfile.status === "online"
      ? "CENTRAL OPERACIONAL"
      : centralProfile.status === "degraded"
      ? "CENTRAL EM ATENÇÃO"
      : "CENTRAL OFFLINE · EM IMPLANTAÇÃO";

  const benefitHighlights = [
    {
      tag: "MAX SAÚDE",
      tagColor: BRAND_COLORS.red,
      title: "Telemedicina Familiar",
      description:
        "Consultas médicas digitais para você e dependentes, em implantação pelo aplicativo.",
      icon: <HeartPulse className="w-5 h-5" />,
      iconColor: BRAND_COLORS.red,
      actionLabel: "Ver Max Saúde",
      onClick: () => setTab("telemedicine"),
    },
    {
      tag: "ATÉ 70% OFF",
      tagColor: BRAND_COLORS.gold,
      title: "Clube de Vantagens Apiaí",
      description:
        "Descontos reais no caixa de farmácias, postos de combustível e mercados credenciados da cidade.",
      icon: <Tag className="w-5 h-5" />,
      iconColor: BRAND_COLORS.gold,
      actionLabel: "Ver Parceiros",
      onClick: () => setTab("club"),
    },
    {
      tag: "MODO DE TESTE",
      tagColor: BRAND_COLORS.blue,
      title: "Central em Implantação",
      description:
        "SOS operando em modo de teste. Canal provisório disponível pelo telefone (15) 98149-3143.",
      icon: <Shield className="w-5 h-5" />,
      iconColor: BRAND_COLORS.blue,
      actionLabel: "Status Operacional",
      onClick: openAdmin,
    },
    {
      tag: "RENDA EXTRA",
      tagColor: BRAND_COLORS.success,
      title: "Comissões Mensais no PIX",
      description:
        "Receba até 15% de comissão recorrente por indicar novos clientes e comércios parceiros.",
      icon: <DollarSign className="w-5 h-5" />,
      iconColor: BRAND_COLORS.success,
      actionLabel: "Abrir Carteira",
      onClick: () => setTab("affiliate"),
    },
  ];

  const servicesShowcase = [
    {
      icon: <AlertTriangle className="w-[18px] h-[18px]" />,
      iconColor: BRAND_COLORS.red,
      badgeText: "Modo Teste",
      title: "Pronta Resposta",
      description: "Acionamento SOS em modo de teste com registro de localização GPS.",
      onClick: openSosPicker,
    },
    {
      icon: <HeartPulse className="w-[18px] h-[18px]" />,
      iconColor: "#38BDF8",
      badgeText: "Implantação",
      title: "Telemedicina",
      description: "Atendimento médico por vídeo em preparação no aplicativo.",
      onClick: () => setTab("telemedicine"),
    },
    {
      icon: <Tag className="w-[18px] h-[18px]" />,
      iconColor: BRAND_COLORS.gold,
      badgeText: "Até 70% OFF",
      title: "Clube Max Apiaí",
      description: "Economia em remédios, combustível e compras no comércio local.",
      onClick: () => setTab("club"),
    },
    {
      icon: <Car className="w-[18px] h-[18px]" />,
      iconColor: BRAND_COLORS.success,
      badgeText: "Noturna",
      title: "Rondas Preventivas",
      description: "Patrulhas com relatório de passagem nas ruas do seu perímetro.",
      onClick: openAdmin,
    },
    {
      icon: <Bot className="w-[18px] h-[18px]" />,
      iconColor: "#A855F7",
      badgeText: "Max IA",
      title: "Max IA",
      description: "Orientador inteligente para segurança, saúde e benefícios da cidade.",
      onClick: openAi,
    },
    {
      icon: <Wallet className="w-[18px] h-[18px]" />,
      iconColor: "#F59E0B",
      badgeText: "PIX Direto",
      title: "Carteira & PIX",
      description: "Gestão de plano, comissões de indicações e saque instantâneo.",
      onClick: () => setTab("affiliate"),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Active SOS Protocol Banner */}
      {activeAlert && (
        <ActiveSosBanner alert={activeAlert} onCancelClick={openCancelSos} />
      )}

      {/* Operational Status Card */}
      <MaxCard
        testId="status_card"
        borderColor={`${statusColor}4D`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: statusColor }}
            />
            <span
              className="text-[11px] font-bold tracking-wider"
              style={{ color: statusColor }}
            >
              {statusHeadline}
            </span>
          </div>

          <MaxPill
            text={centralProfile.status.toUpperCase()}
            color={statusColor}
          />
        </div>

        <div
          className="text-[13.5px] font-semibold mt-2"
          style={{ color: theme.textPrimary }}
        >
          {centralProfile.status === "online"
            ? "Equipe de Pronta Resposta ativa em Apiaí e perímetro."
            : "Central em implantação · SOS operando em modo de teste."}
        </div>

        <div
          className="text-[11.5px] mt-1"
          style={{ color: theme.textMuted }}
        >
          {centralProfile.responseTarget} · Tel. provisório: {centralProfile.phone}
        </div>
      </MaxCard>

      {/* 1-TAP / 2-SECOND SOS CARD */}
      <MaxCard
        testId="sos_card"
        backgroundColor={isDarkMode ? "#16090D" : `${BRAND_COLORS.bordoLight}12`}
        borderColor={`${BRAND_COLORS.bordoLight}99`}
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <div
              className="text-[12px] font-black tracking-wider"
              style={{ color: BRAND_COLORS.red }}
            >
              BOTÃO SOS · MODO DE TESTE
            </div>
            <div
              className="text-[11px] mt-0.5"
              style={{ color: theme.textMuted }}
            >
              Segure por 2s para testar o protocolo SOS
            </div>
          </div>

          <button
            type="button"
            onClick={openSosPicker}
            data-testid="select_emergency_type_button"
            className="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            style={{
              color: BRAND_COLORS.gold,
              border: `1px solid ${BRAND_COLORS.gold}`,
              backgroundColor: `${BRAND_COLORS.gold}14`,
            }}
          >
            Classificar
          </button>
        </div>

        {/* Big SOS Button Center */}
        <div className="py-6 flex items-center justify-center">
          <div
            className="w-[154px] h-[154px] rounded-full flex items-center justify-center transition-all"
            style={{
              background: `radial-gradient(circle, ${BRAND_COLORS.bordoLight}66 0%, transparent 72%)`,
              border: `${Math.round(2 + holdProgress * 5)}px solid ${
                holdProgress > 0 ? BRAND_COLORS.gold : BRAND_COLORS.bordoLight
              }`,
              boxShadow:
                holdProgress > 0
                  ? `0 0 28px ${BRAND_COLORS.gold}66`
                  : `0 0 20px ${BRAND_COLORS.bordo}66`,
            }}
          >
            <button
              type="button"
              data-testid="sos_hold_button"
              onMouseDown={() => setIsHolding(true)}
              onMouseUp={() => setIsHolding(false)}
              onMouseLeave={() => setIsHolding(false)}
              onTouchStart={(e) => {
                e.preventDefault();
                setIsHolding(true);
              }}
              onTouchEnd={() => setIsHolding(false)}
              onTouchCancel={() => setIsHolding(false)}
              aria-label="Segure por 2 segundos para acionar o SOS"
              className="w-[128px] h-[128px] rounded-full flex flex-col items-center justify-center select-none cursor-pointer transition-transform active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${BRAND_COLORS.bordoLight}, ${BRAND_COLORS.bordo}, #4A0012)`,
                border: `2px solid ${
                  holdProgress > 0 ? BRAND_COLORS.gold : `${BRAND_COLORS.gold}66`
                }`,
              }}
            >
              <AlertTriangle className="w-9 h-9 text-white" />
              <span
                className="text-[20px] font-black tracking-wider mt-1 tabular-nums"
                style={{
                  color: holdProgress > 0 ? BRAND_COLORS.gold : "#F8FAFC",
                }}
              >
                {holdProgress > 0 ? `${Math.round(holdProgress * 100)}%` : "SOS"}
              </span>
              <span className="text-[9px] font-bold tracking-wider text-zinc-300 mt-0.5">
                {holdProgress > 0 ? "Mantenha..." : "2 SEGUNDOS"}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10.5px] pt-1">
          <div className="flex items-center gap-1" style={{ color: theme.textMuted }}>
            <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: BRAND_COLORS.gold }} />
            <span>GPS: -24.51235, -48.84220 (Apiaí)</span>
          </div>
          <span
            className="font-medium whitespace-nowrap"
            style={{ color: BRAND_COLORS.success }}
          >
            Precisão ±8m
          </span>
        </div>
      </MaxCard>

      {/* Destaque de Benefícios */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <div
              className="text-[11px] font-bold tracking-wider"
              style={{ color: BRAND_COLORS.gold }}
            >
              DESTAQUE DE BENEFÍCIOS
            </div>
            <div className="text-[10.5px]" style={{ color: theme.textMuted }}>
              Vantagens exclusivas do seu plano em Apiaí
            </div>
          </div>
          <Sparkles className="w-4 h-4" style={{ color: BRAND_COLORS.gold }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {benefitHighlights.map((item) => (
            <div
              key={item.title}
              onClick={item.onClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  item.onClick();
                }
              }}
              className="rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-transform active:scale-[0.99]"
              style={{
                backgroundColor: theme.panel,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <MaxIconBox color={item.iconColor} size={36}>
                    {item.icon}
                  </MaxIconBox>
                  <MaxPill text={item.tag} color={item.tagColor} />
                </div>

                <div
                  className="text-[14px] font-bold mt-3"
                  style={{ color: theme.textPrimary }}
                >
                  {item.title}
                </div>

                <p
                  className="text-[11.5px] leading-relaxed mt-1.5"
                  style={{ color: theme.textMuted }}
                >
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-white/5">
                <span
                  className="text-[11px] font-bold"
                  style={{ color: BRAND_COLORS.gold }}
                >
                  {item.actionLabel}
                </span>
                <ChevronRight
                  className="w-4 h-4"
                  style={{ color: BRAND_COLORS.gold }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Serviços Max Seg (6 serviços) */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <div
              className="text-[11px] font-bold tracking-wider"
              style={{ color: theme.textMuted }}
            >
              SERVIÇOS MAX SEG
            </div>
            <div className="text-[10.5px]" style={{ color: theme.textMuted }}>
              Soluções integradas de proteção e conveniência
            </div>
          </div>
          <span
            className="text-[10.5px] font-bold"
            style={{ color: BRAND_COLORS.gold }}
          >
            6 serviços
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {servicesShowcase.map((srv) => (
            <div
              key={srv.title}
              onClick={srv.onClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  srv.onClick();
                }
              }}
              className="rounded-[14px] p-3.5 cursor-pointer transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: theme.panel,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div className="flex items-center justify-between gap-1.5">
                <MaxIconBox color={srv.iconColor} size={34}>
                  {srv.icon}
                </MaxIconBox>
                <span
                  className="px-1.5 py-0.5 rounded-md text-[9px] font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: `${srv.iconColor}24`,
                    color: srv.iconColor,
                  }}
                >
                  {srv.badgeText}
                </span>
              </div>

              <div
                className="text-[13px] font-bold mt-2.5"
                style={{ color: theme.textPrimary }}
              >
                {srv.title}
              </div>
              <p
                className="text-[10.5px] leading-snug mt-1 line-clamp-2"
                style={{ color: theme.textMuted }}
              >
                {srv.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico de Ronda */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span
            className="text-[11px] font-bold tracking-wider"
            style={{ color: theme.textMuted }}
          >
            HISTÓRICO DE RONDA
          </span>
          <span
            className="text-[10.5px] font-semibold"
            style={{ color: BRAND_COLORS.gold }}
          >
            Apiaí Centro e Bairros
          </span>
        </div>

        <div className="space-y-2.5">
          {patrols.map((patrol) => (
            <MaxCard key={patrol.title}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <MaxIconBox color={patrol.color} size={36}>
                    <Car className="w-[18px] h-[18px]" />
                  </MaxIconBox>
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[13px] font-bold"
                      style={{ color: theme.textPrimary }}
                    >
                      {patrol.title}
                    </div>
                    <p
                      className="text-[11.5px] leading-relaxed mt-0.5"
                      style={{ color: theme.textMuted }}
                    >
                      {patrol.body}
                    </p>
                  </div>
                </div>
                <span
                  className="text-[10.5px] font-medium whitespace-nowrap shrink-0 tabular-nums"
                  style={{ color: theme.textMuted }}
                >
                  {patrol.time}
                </span>
              </div>
            </MaxCard>
          ))}
        </div>
      </div>
    </div>
  );
};
