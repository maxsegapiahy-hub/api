import React, { useState } from "react";
import { Shield, Wifi } from "lucide-react";
import { BRAND_COLORS } from "../data/models";
import { MaxPill, QrCodeView } from "./CommonComponents";

export const MaxVipCard: React.FC<{
  memberName?: string;
  memberId?: string;
}> = ({ memberName = "CARLOS ED. SILVA", memberId = "ID: MAX-8842-AP" }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      data-testid="vip_member_card"
      onClick={() => setFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      aria-label="Cartão VIP Max Club — toque para girar"
      className="w-full h-[216px] perspective-1000 cursor-pointer select-none"
    >
      <div
        className={`relative w-full h-full duration-500 preserve-3d transition-transform ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl p-4 flex flex-col justify-between backface-hidden overflow-hidden shadow-lg"
          style={{
            background: "linear-gradient(135deg, #1E070D 0%, #0F0B08 55%, #1A1408 100%)",
            border: `1.5px solid ${BRAND_COLORS.gold}99`,
          }}
        >
          {/* Top Gold Accent Line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.gold}, transparent)`,
            }}
          />

          {/* Top Row: Brand & Hologram */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-[30px] h-[30px] rounded-[7px] flex items-center justify-center"
                style={{
                  backgroundColor: BRAND_COLORS.bordo,
                  border: `1px solid ${BRAND_COLORS.gold}`,
                }}
              >
                <Shield className="w-[17px] h-[17px]" style={{ color: BRAND_COLORS.gold }} />
              </div>
              <div>
                <div
                  className="text-[14px] font-black tracking-wider leading-tight"
                  style={{ color: BRAND_COLORS.gold }}
                >
                  MAX CLUB
                </div>
                <div className="text-[9px] font-bold tracking-wider text-zinc-400">
                  APIAHY VIP MEMBER
                </div>
              </div>
            </div>

            {/* Hologram Stamp */}
            <div
              className="rounded-md px-2 py-1 text-center"
              style={{
                background: "linear-gradient(135deg, #332600, #554400, #332600)",
                border: `1px solid ${BRAND_COLORS.gold}66`,
              }}
            >
              <div
                className="text-[8px] font-black leading-[10px]"
                style={{ color: BRAND_COLORS.goldLight }}
              >
                MAX
                <br />
                TOTAL
              </div>
            </div>
          </div>

          {/* Middle Row: EMV Chip & Contactless */}
          <div className="flex items-center justify-between">
            <div
              className="w-[38px] h-[28px] rounded-md p-1 flex flex-col justify-evenly"
              style={{
                backgroundColor: `${BRAND_COLORS.gold}D9`,
                border: `1px solid ${BRAND_COLORS.goldLight}`,
              }}
            >
              <div className="w-full h-[1px] bg-[#7A6000]" />
              <div className="w-full h-[1px] bg-[#7A6000]" />
            </div>

            <Wifi
              className="w-6 h-6 rotate-90"
              style={{ color: `${BRAND_COLORS.gold}B3` }}
            />
          </div>

          {/* Bottom Row: Cardholder & VIP Status */}
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[9px] font-bold tracking-wider text-zinc-400">
                TITULAR DO CARTÃO
              </div>
              <div className="text-[14px] font-black tracking-wide text-slate-50 uppercase mt-0.5">
                {memberName}
              </div>
              <div
                className="text-[10px] font-medium tracking-wider mt-0.5"
                style={{ color: BRAND_COLORS.gold }}
              >
                {memberId}
              </div>
            </div>

            <MaxPill text="● VIP ATIVO" color={BRAND_COLORS.success} />
          </div>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl flex flex-col backface-hidden rotate-y-180 overflow-hidden shadow-lg"
          style={{
            backgroundColor: "#101010",
            border: "1.5px solid #2A2A2A",
          }}
        >
          {/* Magnetic Stripe */}
          <div className="w-full h-[34px] bg-black mt-3.5 shrink-0" />

          <div className="flex-1 p-3.5 flex items-center gap-3.5">
            <QrCodeView size={92} />

            <div className="flex-1 min-w-0">
              <div
                className="text-[11.5px] font-bold leading-snug"
                style={{ color: BRAND_COLORS.gold }}
              >
                Validação no comércio de Apiaí
              </div>
              <p className="text-[9.5px] text-zinc-400 leading-relaxed mt-1">
                Apresente este QR Code nas farmácias, postos e mercados parceiros para obter descontos.
              </p>
              <div
                className="text-[10px] font-bold mt-1.5"
                style={{ color: BRAND_COLORS.gold }}
              >
                Central (provisório): (15) 98149-3143
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
