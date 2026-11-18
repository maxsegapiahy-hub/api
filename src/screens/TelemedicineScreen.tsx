import React, { useState } from "react";
import { ArrowLeft, FileText, Hand, Video } from "lucide-react";
import { BRAND_COLORS } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";

export const TelemedicineScreen: React.FC = () => {
  const { setTab, theme, isDarkMode, showToast } = useMaxSeg();
  const [isCallActive, setIsCallActive] = useState(false);

  const steps = [
    {
      icon: <Hand className="w-5 h-5" />,
      title: "1. Toque e Conecte",
      desc: "Clique no botão acima para abrir a sala virtual segura sem precisar agendar.",
    },
    {
      icon: <Video className="w-5 h-5" />,
      title: "2. Vídeo Consulta HD",
      desc: "Converse diretamente com o médico pelo celular ou tablet em áudio e vídeo.",
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "3. Receita e Atestado Digital",
      desc: "Prescrições e atestados digitais com QR Code ICP-Brasil disponibilizados diretamente pelo aplicativo.",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div
            className="text-[12px] font-bold tracking-wider"
            style={{ color: BRAND_COLORS.red }}
          >
            MAX SAÚDE
          </div>
          <h1
            className="text-[19px] font-black mt-0.5"
            style={{ color: theme.textPrimary }}
          >
            Telemedicina Familiar
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setTab("home")}
          aria-label="Voltar ao início"
          className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
          style={{
            backgroundColor: theme.panel,
            border: `1px solid ${theme.border}`,
            color: theme.textMuted,
          }}
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
        </button>
      </div>

      {/* Medical Status Card */}
      <MaxCard
        backgroundColor={isDarkMode ? "#16090D" : `${BRAND_COLORS.bordoLight}14`}
        borderColor={`${BRAND_COLORS.bordoLight}99`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: BRAND_COLORS.gold }}
            />
            <span
              className="text-[11px] font-bold"
              style={{ color: BRAND_COLORS.gold }}
            >
              ATENDIMENTO EM IMPLANTAÇÃO
            </span>
          </div>

          <MaxPill text="EM IMPLANTAÇÃO" color={BRAND_COLORS.gold} />
        </div>

        <div
          className="text-[14px] font-bold mt-2.5"
          style={{ color: theme.textPrimary }}
        >
          Telemedicina familiar em preparação
        </div>

        <p
          className="text-[11.5px] leading-relaxed mt-1"
          style={{ color: theme.textMuted }}
        >
          Módulo em fase de implantação sem prazo de espera anunciado. Canal provisório: (15) 98149-3143.
        </p>

        <div className="mt-4">
          {!isCallActive ? (
            <button
              type="button"
              onClick={() => {
                setIsCallActive(true);
                showToast("Conectando à sala médica segura Max...");
              }}
              data-testid="start_telemedicine_button"
              className="w-full h-12 rounded-xl flex items-center justify-center gap-2 text-[13px] font-bold text-white transition-transform active:scale-[0.99] cursor-pointer"
              style={{
                backgroundColor: BRAND_COLORS.red,
              }}
            >
              <Video className="w-5 h-5" />
              <span>Iniciar Consulta Médica Online</span>
            </button>
          ) : (
            <div
              className="w-full rounded-xl p-4 text-center"
              style={{
                backgroundColor: "#0B1A12",
                border: `1px solid ${BRAND_COLORS.success}`,
              }}
            >
              <div
                className="text-[11px] font-black tracking-wide"
                style={{ color: BRAND_COLORS.success }}
              >
                SALA DE TELECONSULTA CONECTADA
              </div>
              <div className="text-[13.5px] font-bold text-slate-50 mt-1">
                Dra. Mariana Costa · CRM/SP 192841
              </div>
              <div className="text-[10.5px] text-zinc-400 mt-0.5">
                Pronto Atendimento Clínico Geral
              </div>
              <button
                type="button"
                onClick={() => setIsCallActive(false)}
                className="mt-3 px-4 py-1.5 rounded-lg text-[11px] font-bold transition-transform active:scale-95 cursor-pointer"
                style={{
                  color: BRAND_COLORS.red,
                  border: `1px solid ${BRAND_COLORS.red}`,
                }}
              >
                Encerrar Atendimento
              </button>
            </div>
          )}
        </div>
      </MaxCard>

      {/* 3-Step Guide */}
      <div>
        <div
          className="text-[11px] font-bold tracking-wider mb-3"
          style={{ color: theme.textMuted }}
        >
          COMO FUNCIONA O ATENDIMENTO
        </div>

        <div className="space-y-3">
          {steps.map((s) => (
            <MaxCard key={s.title}>
              <div className="flex items-center gap-3">
                <MaxIconBox color={BRAND_COLORS.blue} size={38}>
                  {s.icon}
                </MaxIconBox>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[13px] font-bold"
                    style={{ color: theme.textPrimary }}
                  >
                    {s.title}
                  </div>
                  <p
                    className="text-[11.5px] leading-relaxed mt-0.5"
                    style={{ color: theme.textMuted }}
                  >
                    {s.desc}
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
