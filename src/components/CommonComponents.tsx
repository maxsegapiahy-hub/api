import React from "react";
import {
  Award,
  Bot,
  Home,
  Moon,
  Shield,
  ShieldAlert,
  Store,
  Sun,
  UserCircle,
  Users,
  Wallet,
} from "lucide-react";
import { BRAND_COLORS, MainTab } from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";

export const MaxPill: React.FC<{
  text: string;
  color?: string;
  filled?: boolean;
  className?: string;
}> = ({ text, color = BRAND_COLORS.gold, filled = false, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[9.5px] font-extrabold tracking-wider whitespace-nowrap shrink-0 ${className}`}
      style={{
        border: `1px solid ${color}80`,
        backgroundColor: filled ? color : `${color}1F`,
        color: filled ? "#0F172A" : color,
      }}
    >
      {text}
    </span>
  );
};

export const MaxIconBox: React.FC<{
  children: React.ReactNode;
  color?: string;
  size?: number;
  className?: string;
}> = ({ children, color = BRAND_COLORS.gold, size = 38, className = "" }) => {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-[10px] shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: `${color}26`,
        color,
      }}
    >
      {children}
    </div>
  );
};

export const MaxCard: React.FC<{
  children: React.ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  className?: string;
  onClick?: () => void;
  testId?: string;
}> = ({ children, backgroundColor, borderColor, className = "", onClick, testId }) => {
  const { theme } = useMaxSeg();
  return (
    <div
      data-testid={testId}
      onClick={onClick}
      className={`w-full rounded-2xl p-4 transition-all ${
        onClick ? "cursor-pointer active:scale-[0.99]" : ""
      } ${className}`}
      style={{
        backgroundColor: backgroundColor ?? theme.panel,
        border: `1px solid ${borderColor ?? theme.border}`,
      }}
    >
      {children}
    </div>
  );
};

const QR_CELLS = Array.from({ length: 81 }, (_, index) => {
  const row = Math.floor(index / 9);
  const col = index % 9;
  return (
    (row * 3 + col * 5 + row * col) % 7 < 3 ||
    ((row < 3 || row > 5) && (col < 3 || col > 5))
  );
});

export const QrCodeView: React.FC<{ size?: number; className?: string }> = ({
  size = 120,
  className = "",
}) => {
  const padding = Math.round(size * 0.06);
  return (
    <div
      className={`rounded-[10px] bg-white grid grid-cols-9 grid-rows-9 overflow-hidden shrink-0 shadow-sm ${className}`}
      style={{ width: size, height: size, padding }}
      aria-label="QR Code Max Club Apiahy"
    >
      {QR_CELLS.map((filled, idx) => (
        <div
          key={idx}
          className={filled ? "bg-black" : "bg-white"}
        />
      ))}
    </div>
  );
};

export const MaxHeader: React.FC = () => {
  const {
    userProfile,
    centralProfile,
    isDarkMode,
    theme,
    openProfile,
    openAi,
    openAdmin,
    toggleTheme,
  } = useMaxSeg();

  const profileInitial = userProfile.name.trim().charAt(0).toUpperCase() || "C";

  const statusDotColor =
    centralProfile.status === "online"
      ? BRAND_COLORS.success
      : centralProfile.status === "degraded"
      ? BRAND_COLORS.gold
      : BRAND_COLORS.red;

  return (
    <header
      className="sticky top-0 z-30 w-full px-4 py-3 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: isDarkMode ? "rgba(8, 8, 8, 0.92)" : "rgba(248, 250, 252, 0.92)",
        borderColor: theme.border,
      }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Logo & Status */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: BRAND_COLORS.bordo,
              border: `1px solid ${BRAND_COLORS.gold}80`,
            }}
          >
            <Shield className="w-[21px] h-[21px]" style={{ color: BRAND_COLORS.gold }} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className="text-[15px] font-black tracking-wider whitespace-nowrap"
                style={{ color: theme.textPrimary }}
              >
                MAX SEG
              </span>
              <span
                className="text-[11px] font-bold tracking-wide whitespace-nowrap"
                style={{ color: BRAND_COLORS.gold }}
              >
                ● APIAHY
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className="w-[7px] h-[7px] rounded-full shrink-0"
                style={{ backgroundColor: statusDotColor }}
              />
              <span
                className="text-[10px] font-medium truncate"
                style={{ color: theme.textMuted }}
              >
                {centralProfile.status === "online"
                  ? "Central operacional em Apiaí"
                  : centralProfile.status === "degraded"
                  ? "Central em atenção · Apiaí"
                  : "Em implantação · Apiaí"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Profile Button */}
          <button
            type="button"
            onClick={openProfile}
            data-testid="header_profile_button"
            aria-label="Abrir cadastro do titular"
            title="Cadastro do Titular"
            className="h-9 px-2 rounded-lg flex items-center justify-center gap-1 transition-transform active:scale-95 cursor-pointer"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${theme.border}`,
            }}
          >
            <UserCircle className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.gold }} />
            <span
              className="text-[11px] font-bold"
              style={{ color: theme.textPrimary }}
            >
              {profileInitial}
            </span>
          </button>

          {/* Max IA Button */}
          <button
            type="button"
            onClick={openAi}
            data-testid="header_ai_button"
            aria-label="Abrir Max IA"
            title="Assistente Max IA"
            className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${theme.border}`,
            }}
          >
            <Bot className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.gold }} />
            <span
              className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: BRAND_COLORS.success }}
            />
          </button>

          {/* Admin Panel Button */}
          <button
            type="button"
            onClick={openAdmin}
            data-testid="header_admin_button"
            aria-label="Abrir painel da Central Max"
            title="Painel Operacional Central Max"
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${theme.border}`,
            }}
          >
            <ShieldAlert className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.gold }} />
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            data-testid="header_theme_toggle_button"
            aria-label={isDarkMode ? "Alternar para Modo Claro" : "Alternar para Modo Escuro"}
            title={isDarkMode ? "Alternar para Modo Claro" : "Alternar para Modo Escuro"}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${theme.border}`,
            }}
          >
            {isDarkMode ? (
              <Sun className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.gold }} />
            ) : (
              <Moon className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.bordoLight }} />
            )}
          </button>

          {/* Tier Pill */}
          <MaxPill text="PRATA" color={BRAND_COLORS.gold} />
        </div>
      </div>
    </header>
  );
};

export const MaxBottomNav: React.FC = () => {
  const { currentTab, setTab, theme, isDarkMode } = useMaxSeg();

  const items: { tab: MainTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { tab: "home", label: "Início", icon: Home },
    { tab: "wallet", label: "Carteira", icon: Wallet },
    { tab: "affiliate", label: "Afiliado", icon: Users },
    { tab: "club", label: "Clube", icon: Store },
    { tab: "pins", label: "Pins", icon: Award },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md transition-colors"
      style={{
        backgroundColor: isDarkMode ? "rgba(12, 12, 12, 0.95)" : "rgba(255, 255, 255, 0.95)",
        borderColor: theme.border,
      }}
    >
      <div className="max-w-xl mx-auto grid grid-cols-5 items-center py-2 px-2">
        {items.map(({ tab, label, icon: Icon }) => {
          const active = currentTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setTab(tab)}
              data-testid={`nav_tab_${tab}`}
              className="flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-transform active:scale-95 cursor-pointer relative"
              style={{
                color: active ? BRAND_COLORS.gold : theme.textMuted,
              }}
            >
              <Icon className="w-[21px] h-[21px]" />
              <span
                className={`text-[10px] mt-1 tracking-tight whitespace-nowrap ${
                  active ? "font-bold" : "font-normal"
                }`}
              >
                {label}
              </span>
              {active && (
                <span
                  className="w-4 h-0.5 rounded-full mt-0.5"
                  style={{ backgroundColor: BRAND_COLORS.gold }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
