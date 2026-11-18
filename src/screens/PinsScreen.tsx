import React from "react";
import { Award, Lock, Sparkles } from "lucide-react";
import { BRAND_COLORS } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";

export const PinsScreen: React.FC = () => {
  const { badges, theme, isDarkMode } = useMaxSeg();

  return (
    <div className="space-y-4">
      <div>
        <div
          className="text-[12px] font-bold tracking-wider"
          style={{ color: BRAND_COLORS.gold }}
        >
          INSÍGNIAS & GAMIFICAÇÃO
        </div>
        <h1
          className="text-[19px] font-black mt-0.5"
          style={{ color: theme.textPrimary }}
        >
          Conquistas de Membro VIP
        </h1>
      </div>

      {/* XP Banner Card */}
      <MaxCard
        backgroundColor={isDarkMode ? "#161206" : `${BRAND_COLORS.goldLight}33`}
        borderColor={`${BRAND_COLORS.gold}80`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div
              className="text-[10px] font-bold tracking-wider"
              style={{ color: theme.textMuted }}
            >
              PONTUAÇÃO TOTAL
            </div>
            <div
              className="text-[28px] font-black tabular-nums mt-0.5"
              style={{ color: BRAND_COLORS.gold }}
            >
              1.840 XP
            </div>
            <div
              className="text-[11.5px] font-medium mt-0.5"
              style={{ color: BRAND_COLORS.success }}
            >
              Membro Engajado Apiahy
            </div>
          </div>

          <div
            className="w-[54px] h-[54px] rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${BRAND_COLORS.gold}26`,
              border: `1px solid ${BRAND_COLORS.gold}`,
            }}
          >
            <Award className="w-[30px] h-[30px]" style={{ color: BRAND_COLORS.gold }} />
          </div>
        </div>
      </MaxCard>

      <div>
        <div
          className="text-[11px] font-bold tracking-wider mb-3"
          style={{ color: theme.textMuted }}
        >
          SUAS CONQUISTAS
        </div>

        <div className="space-y-3">
          {badges.map((badge) => (
            <MaxCard
              key={badge.id}
              borderColor={
                badge.isUnlocked ? `${badge.color}66` : theme.border
              }
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <MaxIconBox
                    color={badge.isUnlocked ? badge.color : theme.textMuted}
                    size={40}
                  >
                    {badge.isUnlocked ? (
                      <Sparkles className="w-5 h-5" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </MaxIconBox>
                  <div className="min-w-0">
                    <div
                      className="text-[13px] font-bold"
                      style={{ color: theme.textPrimary }}
                    >
                      {badge.title}
                    </div>
                    <div
                      className="text-[11.5px] mt-0.5"
                      style={{ color: theme.textMuted }}
                    >
                      {badge.body}
                    </div>
                  </div>
                </div>

                <MaxPill
                  text={badge.isUnlocked ? "CONCLUÍDO" : "BLOQUEADO"}
                  color={
                    badge.isUnlocked ? BRAND_COLORS.success : theme.textMuted
                  }
                />
              </div>
            </MaxCard>
          ))}
        </div>
      </div>
    </div>
  );
};
