import React from "react";
import { HeartPulse, Percent, QrCode, Shield, ShieldCheck } from "lucide-react";
import { BRAND_COLORS } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";
import { MaxVipCard } from "../components/VipCard";

export const WalletScreen: React.FC = () => {
  const { userProfile, theme, openQr } = useMaxSeg();

  const benefits = [
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Pronta Resposta (Modo de Teste)",
      desc: "Protocolos de teste e canal provisório pelo telefone (15) 98149-3143.",
    },
    {
      icon: <HeartPulse className="w-5 h-5" />,
      title: "Telemedicina Familiar",
      desc: "Consultas ilimitadas para você e dependentes sem coparticipação.",
    },
    {
      icon: <Percent className="w-5 h-5" />,
      title: "Clube Apiahy de Descontos",
      desc: "Até 70% em farmácias, postos e comércio credenciado.",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Ronda Preventiva Noturna",
      desc: "Monitoramento e varredura periódica do seu endereço.",
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <div
          className="text-[12px] font-bold tracking-wider"
          style={{ color: BRAND_COLORS.gold }}
        >
          CARTEIRA DE MEMBRO
        </div>
        <h1
          className="text-[19px] font-black mt-0.5"
          style={{ color: theme.textPrimary }}
        >
          Cartão VIP & Credencial Apiaí
        </h1>
        <p
          className="text-[11.5px] mt-0.5"
          style={{ color: theme.textMuted }}
        >
          Toque no cartão para girar e ver o verso com o QR Code.
        </p>
      </div>

      {/* 3D Flip VIP Card */}
      <MaxVipCard
        memberName={userProfile.name}
        memberId="ID: MAX-8842-AP"
      />

      {/* Expand QR Code Action */}
      <button
        type="button"
        onClick={openQr}
        data-testid="enlarge_qr_button"
        className="w-full h-12 rounded-xl flex items-center justify-center gap-2 text-[13px] font-bold transition-transform active:scale-[0.99] cursor-pointer"
        style={{
          color: BRAND_COLORS.gold,
          border: `1.5px solid ${BRAND_COLORS.gold}`,
          backgroundColor: `${BRAND_COLORS.gold}14`,
        }}
      >
        <QrCode className="w-[18px] h-[18px]" />
        <span>Expandir QR Code para o Caixa</span>
      </button>

      {/* Benefits Included in Plan */}
      <div className="pt-2">
        <div
          className="text-[11px] font-bold tracking-wider mb-3"
          style={{ color: theme.textMuted }}
        >
          BENEFÍCIOS ATIVOS NESTE PLANO
        </div>

        <div className="space-y-3">
          {benefits.map((b) => (
            <MaxCard key={b.title}>
              <div className="flex items-center gap-3">
                <MaxIconBox color={BRAND_COLORS.gold} size={38}>
                  {b.icon}
                </MaxIconBox>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="text-[13px] font-bold"
                      style={{ color: theme.textPrimary }}
                    >
                      {b.title}
                    </span>
                    <MaxPill text="INCLUSO" color={BRAND_COLORS.success} />
                  </div>
                  <p
                    className="text-[11.5px] mt-0.5 leading-relaxed"
                    style={{ color: theme.textMuted }}
                  >
                    {b.desc}
                  </p>
                </div>
              </div>
            </MaxCard>
          ))}
        </div>
      </div>
    </div>
  );
};
