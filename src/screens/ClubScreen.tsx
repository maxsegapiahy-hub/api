import React from "react";
import { Fuel, Pill, Shirt, ShoppingCart } from "lucide-react";
import { BRAND_COLORS, Merchant } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill } from "../components/CommonComponents";

export const ClubScreen: React.FC = () => {
  const {
    selectedCategory,
    setCategory,
    filteredMerchants,
    theme,
    openCoupon,
  } = useMaxSeg();

  const categories: { id: string; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "farmacia", label: "Farmácias" },
    { id: "posto", label: "Combustível" },
    { id: "mercado", label: "Mercados" },
    { id: "vestuario", label: "Vestuário" },
  ];

  const getMerchantIcon = (cat: Merchant["category"]) => {
    switch (cat) {
      case "farmacia":
        return <Pill className="w-5 h-5" />;
      case "posto":
        return <Fuel className="w-5 h-5" />;
      case "mercado":
        return <ShoppingCart className="w-5 h-5" />;
      default:
        return <Shirt className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <div
          className="text-[12px] font-bold tracking-wider"
          style={{ color: BRAND_COLORS.gold }}
        >
          CLUBE MAX APIAHY
        </div>
        <h1
          className="text-[19px] font-black mt-0.5"
          style={{ color: theme.textPrimary }}
        >
          Descontos & Parceiros Locais
        </h1>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { number: "70%", label: "Max Desconto", color: BRAND_COLORS.gold },
          { number: "VIP", label: "Clube Apiaí", color: BRAND_COLORS.success },
          { number: "15+", label: "Parceiros Apiaí", color: BRAND_COLORS.blue },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-3 text-center"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${theme.border}`,
            }}
          >
            <div
              className="text-[20px] font-black tabular-nums"
              style={{ color: stat.color }}
            >
              {stat.number}
            </div>
            <div
              className="text-[9.5px] font-bold mt-0.5"
              style={{ color: theme.textMuted }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Filter Chips Horizontal Scroll */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isSelected ? "font-bold" : "font-medium"
              }`}
              style={{
                backgroundColor: isSelected ? BRAND_COLORS.gold : theme.panel,
                border: `1px solid ${
                  isSelected ? BRAND_COLORS.gold : theme.border
                }`,
                color: isSelected ? "#0F172A" : theme.textPrimary,
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Merchant List */}
      <div className="space-y-3">
        {filteredMerchants.map((merchant) => (
          <MaxCard key={merchant.id}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <MaxIconBox color={merchant.color} size={42}>
                  {getMerchantIcon(merchant.category)}
                </MaxIconBox>
                <div className="min-w-0">
                  <MaxPill
                    text={merchant.tag.toUpperCase()}
                    color={merchant.color}
                  />
                  <div
                    className="text-[14px] font-bold mt-1 truncate"
                    style={{ color: theme.textPrimary }}
                  >
                    {merchant.name}
                  </div>
                  <div
                    className="text-[12px] font-bold mt-0.5"
                    style={{ color: BRAND_COLORS.success }}
                  >
                    {merchant.discount}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openCoupon(merchant)}
                className="px-3.5 py-2 rounded-lg text-[11.5px] font-bold transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: BRAND_COLORS.gold,
                  color: "#0F172A",
                }}
              >
                Cupom
              </button>
            </div>
          </MaxCard>
        ))}
      </div>
    </div>
  );
};
