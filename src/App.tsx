import React from "react";
import { MaxSegProvider, useMaxSeg } from "./context/MaxSegContext";
import { MaxBottomNav, MaxHeader } from "./components/CommonComponents";
import {
  AdminDialog,
  CouponDialog,
  MaxAiDialog,
  PixWithdrawalDialog,
  ProfileDialog,
  QrEnlargeDialog,
  SosCancelDialog,
  SosPickerDialog,
} from "./components/Modals";
import { HomeScreen } from "./screens/HomeScreen";
import { WalletScreen } from "./screens/WalletScreen";
import { AffiliateScreen } from "./screens/AffiliateScreen";
import { ClubScreen } from "./screens/ClubScreen";
import { PinsScreen } from "./screens/PinsScreen";
import { TelemedicineScreen } from "./screens/TelemedicineScreen";
import { BRAND_COLORS } from "./data/models";

const AppShell: React.FC = () => {
  const { currentTab, toastMessage, theme } = useMaxSeg();

  const renderScreen = () => {
    switch (currentTab) {
      case "home":
        return <HomeScreen />;
      case "wallet":
        return <WalletScreen />;
      case "affiliate":
        return <AffiliateScreen />;
      case "club":
        return <ClubScreen />;
      case "pins":
        return <PinsScreen />;
      case "telemedicine":
        return <TelemedicineScreen />;
    }
  };

  return (
    <div
      className="min-h-screen w-full transition-colors duration-200 flex flex-col"
      style={{
        backgroundColor: theme.bg,
        color: theme.textPrimary,
      }}
    >
      <MaxHeader />

      <main className="flex-1 w-full max-w-xl mx-auto px-4 pt-4 pb-24">
        {renderScreen()}
      </main>

      <MaxBottomNav />

      {/* Toast Message Overlay */}
      {toastMessage && (
        <div className="fixed top-16 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
          <div
            className="rounded-xl px-4 py-2.5 text-[12px] font-medium shadow-xl pointer-events-auto"
            style={{
              backgroundColor: theme.panel,
              border: `1px solid ${BRAND_COLORS.gold}`,
              color: theme.textPrimary,
            }}
          >
            {toastMessage}
          </div>
        </div>
      )}

      {/* Modals */}
      <SosPickerDialog />
      <SosCancelDialog />
      <ProfileDialog />
      <MaxAiDialog />
      <PixWithdrawalDialog />
      <QrEnlargeDialog />
      <CouponDialog />
      <AdminDialog />
    </div>
  );
};

export function App() {
  return (
    <MaxSegProvider>
      <AppShell />
    </MaxSegProvider>
  );
}

export default App;
