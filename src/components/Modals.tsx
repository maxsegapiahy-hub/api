import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Bot,
  Car,
  Flame,
  HeartPulse,
  HelpCircle,
  MapPin,
  Moon,
  Plus,
  Save,
  Send,
  Shield,
  ShieldAlert,
  Sun,
  Tag,
  Trash2,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import {
  BRAND_COLORS,
  EMERGENCY_TYPE_LABELS,
  EmergencyType,
  SosStatusKey,
  formatSosCoordinates,
  getSosPriority,
} from "../data/models";
import { useMaxSeg } from "../context/MaxSegContext";
import { MaxCard, MaxIconBox, MaxPill, QrCodeView } from "./CommonComponents";

const ModalBackdrop: React.FC<{
  onDismiss: () => void;
  testId?: string;
  children: React.ReactNode;
}> = ({ onDismiss, testId, children }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onDismiss}
    >
      <div
        data-testid={testId}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl"
      >
        {children}
      </div>
    </div>
  );
};

export const SosPickerDialog: React.FC = () => {
  const {
    isSosPickerOpen,
    closeSosPicker,
    selectedEmergencyType,
    setEmergencyType,
    confirmSos,
    theme,
    isDarkMode,
  } = useMaxSeg();

  if (!isSosPickerOpen) return null;

  const priorityRule = getSosPriority(selectedEmergencyType);
  const priorityColor =
    priorityRule.priority === "critical"
      ? BRAND_COLORS.red
      : priorityRule.priority === "high"
      ? BRAND_COLORS.gold
      : BRAND_COLORS.blue;

  const options: {
    type: EmergencyType;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { type: "security", label: "Segurança", icon: <Shield className="w-5 h-5" /> },
    { type: "medical", label: "Saúde", icon: <HeartPulse className="w-5 h-5" /> },
    { type: "fire", label: "Incêndio", icon: <Flame className="w-5 h-5" /> },
    { type: "accident", label: "Acidente", icon: <Car className="w-5 h-5" /> },
    { type: "other", label: "Outra", icon: <HelpCircle className="w-5 h-5" /> },
  ];

  return (
    <ModalBackdrop onDismiss={closeSosPicker} testId="sos_picker_dialog">
      <div
        className="p-5 flex flex-col items-center text-center overflow-y-auto"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: BRAND_COLORS.bordo,
            border: `1px solid ${BRAND_COLORS.gold}`,
          }}
        >
          <AlertTriangle
            className="w-6 h-6"
            style={{ color: BRAND_COLORS.gold }}
          />
        </div>

        <h2
          className="text-[17px] font-bold mt-3"
          style={{ color: theme.textPrimary }}
        >
          Qual é o tipo de emergência?
        </h2>

        <p
          className="text-[12px] mt-1 mb-4 leading-relaxed"
          style={{ color: theme.textMuted }}
        >
          A classificação ajuda a Central Max a priorizar o despacho correto.
        </p>

        {/* First row: 3 options */}
        <div className="w-full grid grid-cols-3 gap-2">
          {options.slice(0, 3).map((opt) => {
            const active = selectedEmergencyType === opt.type;
            return (
              <button
                key={opt.type}
                type="button"
                onClick={() => setEmergencyType(opt.type)}
                className="rounded-xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
                style={{
                  backgroundColor: active
                    ? `${BRAND_COLORS.gold}26`
                    : isDarkMode
                    ? "#0F0F0F"
                    : theme.carbon,
                  border: `1px solid ${
                    active ? BRAND_COLORS.gold : theme.border
                  }`,
                  color: active ? BRAND_COLORS.gold : theme.textMuted,
                }}
              >
                {opt.icon}
                <span
                  className={`text-[11px] whitespace-nowrap ${
                    active ? "font-bold" : "font-normal"
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Second row: 2 options */}
        <div className="w-full grid grid-cols-2 gap-2 mt-2">
          {options.slice(3).map((opt) => {
            const active = selectedEmergencyType === opt.type;
            return (
              <button
                key={opt.type}
                type="button"
                onClick={() => setEmergencyType(opt.type)}
                className="rounded-xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
                style={{
                  backgroundColor: active
                    ? `${BRAND_COLORS.gold}26`
                    : isDarkMode
                    ? "#0F0F0F"
                    : theme.carbon,
                  border: `1px solid ${
                    active ? BRAND_COLORS.gold : theme.border
                  }`,
                  color: active ? BRAND_COLORS.gold : theme.textMuted,
                }}
              >
                {opt.icon}
                <span
                  className={`text-[11px] whitespace-nowrap ${
                    active ? "font-bold" : "font-normal"
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Priority Preview Box */}
        <div
          className="w-full rounded-xl p-3 mt-3.5 text-left flex items-center gap-2.5"
          style={{
            backgroundColor: isDarkMode ? "#0D0D0D" : theme.carbon,
            border: `1px solid ${priorityColor}80`,
          }}
        >
          <AlertCircle
            className="w-5 h-5 shrink-0"
            style={{ color: priorityColor }}
          />
          <div>
            <div
              className="text-[12px] font-bold"
              style={{ color: priorityColor }}
            >
              Prioridade {priorityRule.label}
            </div>
            <div
              className="text-[10.5px]"
              style={{ color: theme.textMuted }}
            >
              {priorityRule.explanation}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={confirmSos}
          data-testid="confirm_sos_button"
          className="w-full h-12 rounded-xl mt-4 flex items-center justify-center gap-2 text-[13px] font-bold text-white transition-transform active:scale-[0.99] cursor-pointer"
          style={{ backgroundColor: BRAND_COLORS.red }}
        >
          <Send className="w-[18px] h-[18px]" />
          <span>Enviar alerta SOS agora</span>
        </button>

        <button
          type="button"
          onClick={closeSosPicker}
          className="mt-2 py-1.5 px-4 text-[12px] font-medium cursor-pointer"
          style={{ color: theme.textMuted }}
        >
          Cancelar
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const SosCancelDialog: React.FC = () => {
  const { isSosCancelOpen, closeCancelSos, confirmCancelSos, theme } = useMaxSeg();

  if (!isSosCancelOpen) return null;

  return (
    <ModalBackdrop onDismiss={closeCancelSos} testId="sos_cancel_dialog">
      <div
        className="p-5"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div className="flex items-center gap-2">
          <XCircle className="w-5 h-5" style={{ color: BRAND_COLORS.red }} />
          <h2
            className="text-[17px] font-bold"
            style={{ color: theme.textPrimary }}
          >
            Cancelar alerta SOS?
          </h2>
        </div>

        <p
          className="text-[13px] leading-relaxed mt-2.5"
          style={{ color: theme.textMuted }}
        >
          A Central Max será notificada e a equipe de pronta resposta encerrará o deslocamento com segurança.
        </p>

        <div className="flex items-center justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={closeCancelSos}
            className="px-3.5 py-2 rounded-lg text-[12px] font-medium cursor-pointer"
            style={{ color: theme.textMuted }}
          >
            Manter atendimento
          </button>
          <button
            type="button"
            onClick={confirmCancelSos}
            className="px-4 py-2 rounded-lg text-[12px] font-bold text-white cursor-pointer"
            style={{ backgroundColor: BRAND_COLORS.red }}
          >
            Sim, cancelar SOS
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

export const ProfileDialog: React.FC = () => {
  const {
    isProfileOpen,
    closeProfile,
    isDarkMode,
    setDarkMode,
    theme,
    editName,
    setEditName,
    editEmail,
    setEditEmail,
    editPhone,
    setEditPhone,
    editContacts,
    addEmergencyContact,
    updateEmergencyContact,
    removeEmergencyContact,
    editCentralName,
    setEditCentralName,
    editCentralPhone,
    setEditCentralPhone,
    profileError,
    profileSuccess,
    saveProfile,
  } = useMaxSeg();

  if (!isProfileOpen) return null;

  return (
    <ModalBackdrop onDismiss={closeProfile} testId="profile_dialog">
      <div
        className="p-5 flex flex-col max-h-[88vh]"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3">
          <div>
            <h2
              className="text-[17px] font-bold"
              style={{ color: theme.textPrimary }}
            >
              Cadastro do Titular
            </h2>
            <p className="text-[11px]" style={{ color: theme.textMuted }}>
              Seus dados e contatos de emergência
            </p>
          </div>
          <button
            type="button"
            onClick={closeProfile}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            style={{ color: theme.textMuted }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {/* Theme Selector Card */}
          <div
            data-testid="theme_selector_card"
            className="rounded-xl p-3"
            style={{
              backgroundColor: theme.carbon,
              border: `1px solid ${theme.border}`,
            }}
          >
            <div className="flex items-center gap-2">
              {isDarkMode ? (
                <Moon className="w-5 h-5" style={{ color: BRAND_COLORS.gold }} />
              ) : (
                <Sun className="w-5 h-5" style={{ color: BRAND_COLORS.gold }} />
              )}
              <div>
                <div
                  className="text-[12px] font-bold"
                  style={{ color: theme.textPrimary }}
                >
                  Aparência & Leitura Noturna
                </div>
                <div className="text-[10px]" style={{ color: theme.textMuted }}>
                  {isDarkMode
                    ? "Modo Noturno (Escuro) ativo"
                    : "Modo Diurno (Claro) ativo"}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2.5">
              <button
                type="button"
                data-testid="theme_dark_option"
                onClick={() => setDarkMode(true)}
                className="py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 text-[11px] cursor-pointer"
                style={{
                  backgroundColor: isDarkMode
                    ? `${BRAND_COLORS.gold}26`
                    : "transparent",
                  border: `1px solid ${
                    isDarkMode ? BRAND_COLORS.gold : theme.border
                  }`,
                  color: isDarkMode ? BRAND_COLORS.gold : theme.textPrimary,
                  fontWeight: isDarkMode ? 700 : 400,
                }}
              >
                <Moon className="w-4 h-4" />
                <span>Noturno (Escuro)</span>
              </button>

              <button
                type="button"
                data-testid="theme_light_option"
                onClick={() => setDarkMode(false)}
                className="py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 text-[11px] cursor-pointer"
                style={{
                  backgroundColor: !isDarkMode
                    ? `${BRAND_COLORS.gold}26`
                    : "transparent",
                  border: `1px solid ${
                    !isDarkMode ? BRAND_COLORS.gold : theme.border
                  }`,
                  color: !isDarkMode ? BRAND_COLORS.gold : theme.textPrimary,
                  fontWeight: !isDarkMode ? 700 : 400,
                }}
              >
                <Sun className="w-4 h-4" />
                <span>Diurno (Claro)</span>
              </button>
            </div>
          </div>

          {/* User Inputs */}
          <div>
            <label
              className="block text-[10.5px] font-semibold mb-1"
              style={{ color: theme.textMuted }}
            >
              Nome Completo
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Nome Completo"
              className="w-full h-10 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>

          <div>
            <label
              className="block text-[10.5px] font-semibold mb-1"
              style={{ color: theme.textMuted }}
            >
              E-mail
            </label>
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="E-mail"
              className="w-full h-10 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>

          <div>
            <label
              className="block text-[10.5px] font-semibold mb-1"
              style={{ color: theme.textMuted }}
            >
              Telefone
            </label>
            <input
              type="tel"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              placeholder="(15) 98149-3143"
              className="w-full h-10 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>

          {/* Emergency Contacts */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-[12.5px] font-bold"
                style={{ color: BRAND_COLORS.gold }}
              >
                Contatos de Emergência ({editContacts.length}/3)
              </span>
              {editContacts.length < 3 && (
                <button
                  type="button"
                  onClick={addEmergencyContact}
                  className="flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                  style={{ color: BRAND_COLORS.gold }}
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {editContacts.map((contact, index) => (
                <div
                  key={index}
                  className="rounded-xl p-3 space-y-2"
                  style={{
                    backgroundColor: theme.carbon,
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-bold"
                      style={{ color: theme.textPrimary }}
                    >
                      Contato #{index + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateEmergencyContact(
                            index,
                            contact.name,
                            contact.phone,
                            contact.relationship,
                            !contact.isPrimary
                          )
                        }
                        className="text-[10.5px] font-semibold cursor-pointer"
                        style={{
                          color: contact.isPrimary
                            ? BRAND_COLORS.success
                            : theme.textMuted,
                        }}
                      >
                        {contact.isPrimary ? "★ Principal" : "Definir Principal"}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeEmergencyContact(index)}
                        aria-label={`Remover contato ${index + 1}`}
                        className="p-1 cursor-pointer"
                        style={{ color: BRAND_COLORS.red }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) =>
                      updateEmergencyContact(
                        index,
                        e.target.value,
                        contact.phone,
                        contact.relationship,
                        Boolean(contact.isPrimary)
                      )
                    }
                    placeholder="Nome do contato"
                    className="w-full h-9 px-2.5 rounded-lg text-[12px] outline-none"
                    style={{
                      backgroundColor: theme.panel,
                      border: `1px solid ${theme.border}`,
                      color: theme.textPrimary,
                    }}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="tel"
                      value={contact.phone}
                      onChange={(e) =>
                        updateEmergencyContact(
                          index,
                          contact.name,
                          e.target.value,
                          contact.relationship,
                          Boolean(contact.isPrimary)
                        )
                      }
                      placeholder="Telefone"
                      className="w-full h-9 px-2.5 rounded-lg text-[12px] outline-none"
                      style={{
                        backgroundColor: theme.panel,
                        border: `1px solid ${theme.border}`,
                        color: theme.textPrimary,
                      }}
                    />
                    <input
                      type="text"
                      value={contact.relationship}
                      onChange={(e) =>
                        updateEmergencyContact(
                          index,
                          contact.name,
                          contact.phone,
                          e.target.value,
                          Boolean(contact.isPrimary)
                        )
                      }
                      placeholder="Parentesco"
                      className="w-full h-9 px-2.5 rounded-lg text-[12px] outline-none"
                      style={{
                        backgroundColor: theme.panel,
                        border: `1px solid ${theme.border}`,
                        color: theme.textPrimary,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Central Config */}
          <div className="pt-1 space-y-2">
            <div
              className="text-[12.5px] font-bold"
              style={{ color: BRAND_COLORS.gold }}
            >
              Central de Atendimento
            </div>
            <input
              type="text"
              value={editCentralName}
              onChange={(e) => setEditCentralName(e.target.value)}
              placeholder="Nome da Central"
              className="w-full h-10 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
            <input
              type="tel"
              value={editCentralPhone}
              onChange={(e) => setEditCentralPhone(e.target.value)}
              placeholder="Telefone da Central"
              className="w-full h-10 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>
        </div>

        {profileError && (
          <div
            className="text-[11px] font-semibold mt-2"
            style={{ color: BRAND_COLORS.red }}
          >
            {profileError}
          </div>
        )}

        {profileSuccess && (
          <div
            className="text-[11px] font-semibold mt-2"
            style={{ color: BRAND_COLORS.success }}
          >
            Perfil salvo com sucesso!
          </div>
        )}

        <button
          type="button"
          onClick={saveProfile}
          className="w-full h-12 rounded-xl mt-3 flex items-center justify-center gap-2 text-[13px] font-bold transition-transform active:scale-[0.99] cursor-pointer shrink-0"
          style={{
            backgroundColor: BRAND_COLORS.gold,
            color: "#080808",
          }}
        >
          <Save className="w-[18px] h-[18px]" />
          <span>Salvar Perfil</span>
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const MaxAiDialog: React.FC = () => {
  const { isAiOpen, closeAi, chatMessages, sendAiMessage, theme, isDarkMode } =
    useMaxSeg();
  const [inputText, setInputText] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isAiOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isAiOpen]);

  if (!isAiOpen) return null;

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendAiMessage(inputText);
    setInputText("");
  };

  return (
    <ModalBackdrop onDismiss={closeAi} testId="max_ai_dialog">
      <div
        className="p-4 flex flex-col h-[78vh] max-h-[560px]"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: theme.border }}>
          <div className="flex items-center gap-2">
            <div
              className="w-[34px] h-[34px] rounded-lg flex items-center justify-center"
              style={{
                backgroundColor: BRAND_COLORS.bordo,
                border: `1px solid ${BRAND_COLORS.gold}`,
              }}
            >
              <Bot className="w-[18px] h-[18px]" style={{ color: BRAND_COLORS.gold }} />
            </div>
            <div>
              <div
                className="text-[15px] font-bold"
                style={{ color: theme.textPrimary }}
              >
                Max IA Apiahy
              </div>
              <div
                className="text-[10.5px] font-medium"
                style={{ color: BRAND_COLORS.success }}
              >
                Assistente de segurança e saúde
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAi}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            style={{ color: theme.textMuted }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-3 space-y-2.5 pr-1">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.fromUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className="max-w-[82%] p-3 text-[12px] leading-relaxed"
                style={{
                  backgroundColor: msg.fromUser
                    ? BRAND_COLORS.gold
                    : isDarkMode
                    ? "#222222"
                    : theme.carbon,
                  color: msg.fromUser ? "#080808" : theme.textPrimary,
                  borderRadius: msg.fromUser
                    ? "14px 14px 2px 14px"
                    : "14px 14px 14px 2px",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2">
          {["Descontos", "Telemedicina", "Como acionar SOS"].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendAiMessage(prompt)}
              className="px-2.5 py-1 rounded-full text-[10.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: isDarkMode ? "#1E1E1E" : theme.carbon,
                border: `1px solid ${theme.border}`,
                color: BRAND_COLORS.gold,
              }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Digite sua dúvida..."
            className="flex-1 h-11 px-3 rounded-xl text-[12.5px] outline-none"
            style={{
              backgroundColor: theme.carbon,
              border: `1px solid ${theme.border}`,
              color: theme.textPrimary,
            }}
          />
          <button
            type="button"
            onClick={handleSend}
            aria-label="Enviar mensagem"
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
            style={{
              backgroundColor: BRAND_COLORS.gold,
              color: "#080808",
            }}
          >
            <Send className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

export const PixWithdrawalDialog: React.FC = () => {
  const { isPixOpen, closePix, commissionBalance, withdrawPix, theme } =
    useMaxSeg();
  const [pixKey, setPixKey] = useState("carlos.silva@email.com");
  const [amountInput, setAmountInput] = useState("");

  useEffect(() => {
    if (isPixOpen) {
      setAmountInput(commissionBalance.toFixed(2).replace(".", ","));
    }
  }, [commissionBalance, isPixOpen]);

  if (!isPixOpen) return null;

  const parsedAmount =
    Number(amountInput.replace(/\./g, "").replace(",", ".")) || commissionBalance;

  return (
    <ModalBackdrop onDismiss={closePix} testId="pix_dialog">
      <div
        className="p-5 flex flex-col items-center text-center"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${BRAND_COLORS.gold}26` }}
        >
          <Wallet className="w-6 h-6" style={{ color: BRAND_COLORS.gold }} />
        </div>

        <h2
          className="text-[17px] font-bold mt-2.5"
          style={{ color: theme.textPrimary }}
        >
          Saque de Comissões PIX
        </h2>
        <div
          className="text-[13px] font-bold tabular-nums mt-0.5"
          style={{ color: BRAND_COLORS.success }}
        >
          Saldo disponível: R$ {commissionBalance.toFixed(2).replace(".", ",")}
        </div>

        <div className="w-full text-left mt-4 space-y-3">
          <div>
            <label
              className="block text-[10.5px] font-semibold mb-1"
              style={{ color: theme.textMuted }}
            >
              Chave PIX (CPF/E-mail/Telefone)
            </label>
            <input
              type="text"
              value={pixKey}
              onChange={(e) => setPixKey(e.target.value)}
              className="w-full h-11 px-3 rounded-xl text-[12.5px] outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>

          <div>
            <label
              className="block text-[10.5px] font-semibold mb-1"
              style={{ color: theme.textMuted }}
            >
              Valor do Saque (R$)
            </label>
            <input
              type="text"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full h-11 px-3 rounded-xl text-[14px] font-bold tabular-nums outline-none"
              style={{
                backgroundColor: theme.carbon,
                border: `1px solid ${theme.border}`,
                color: theme.textPrimary,
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => withdrawPix(parsedAmount, pixKey)}
          className="w-full h-12 rounded-xl mt-4 font-bold text-[13px] cursor-pointer transition-transform active:scale-[0.99]"
          style={{
            backgroundColor: BRAND_COLORS.gold,
            color: "#080808",
          }}
        >
          Transferir R$ {parsedAmount.toFixed(2).replace(".", ",")} via PIX
        </button>

        <button
          type="button"
          onClick={closePix}
          className="mt-2 py-1.5 px-4 text-[12px] font-medium cursor-pointer"
          style={{ color: theme.textMuted }}
        >
          Cancelar
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const QrEnlargeDialog: React.FC = () => {
  const { isQrOpen, closeQr, userProfile, theme, isDarkMode } = useMaxSeg();

  if (!isQrOpen) return null;

  return (
    <ModalBackdrop onDismiss={closeQr} testId="qr_enlarge_dialog">
      <div
        className="p-6 flex flex-col items-center text-center"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        <h2
          className="text-[17px] font-bold"
          style={{ color: theme.textPrimary }}
        >
          QR Code Max Club Apiahy
        </h2>
        <p className="text-[11px] mt-0.5" style={{ color: theme.textMuted }}>
          Mostre na tela do caixa para validar descontos
        </p>

        <div className="my-5">
          <QrCodeView size={200} />
        </div>

        <div
          className="text-[12px] font-bold uppercase"
          style={{ color: BRAND_COLORS.gold }}
        >
          {userProfile.name} · ID: MAX-8842-AP
        </div>
        <div
          className="text-[10.5px] mt-0.5"
          style={{ color: theme.textMuted }}
        >
          Plano Max Total · Válido em toda a rede de Apiaí
        </div>

        <button
          type="button"
          onClick={closeQr}
          className="w-full h-11 rounded-xl mt-4 text-[13px] font-bold cursor-pointer"
          style={{
            backgroundColor: isDarkMode ? "#222222" : theme.carbon,
            color: theme.textPrimary,
          }}
        >
          Fechar
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const CouponDialog: React.FC = () => {
  const { selectedCoupon, closeCoupon, theme, isDarkMode, showToast } =
    useMaxSeg();

  if (!selectedCoupon) return null;

  const code = `MAX-${selectedCoupon.category.toUpperCase()}-AP`;

  return (
    <ModalBackdrop onDismiss={closeCoupon} testId="coupon_dialog">
      <div
        className="p-5 flex flex-col items-center text-center"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        <MaxIconBox color={selectedCoupon.color} size={48}>
          <Tag className="w-6 h-6" />
        </MaxIconBox>

        <h2
          className="text-[17px] font-bold mt-2.5"
          style={{ color: theme.textPrimary }}
        >
          Cupom Exclusivo
        </h2>
        <div
          className="text-[13px] font-medium mt-0.5"
          style={{ color: BRAND_COLORS.gold }}
        >
          {selectedCoupon.name}
        </div>
        <div
          className="text-[12px] font-bold mt-0.5"
          style={{ color: BRAND_COLORS.success }}
        >
          {selectedCoupon.discount}
        </div>

        <div
          className="w-full rounded-xl p-3.5 my-4"
          style={{
            backgroundColor: isDarkMode ? "#0D0D0D" : theme.carbon,
            border: `1px solid ${BRAND_COLORS.gold}80`,
          }}
        >
          <div
            className="text-[9px] tracking-wider"
            style={{ color: theme.textMuted }}
          >
            CÓDIGO DE DESCONTO
          </div>
          <div
            className="text-[18px] font-black tracking-widest mt-1"
            style={{ color: BRAND_COLORS.gold }}
          >
            {code}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            closeCoupon();
            showToast(`Cupom ${code} salvo na sua carteira!`);
          }}
          className="w-full h-11 rounded-xl text-[13px] font-bold cursor-pointer transition-transform active:scale-[0.99]"
          style={{
            backgroundColor: BRAND_COLORS.gold,
            color: "#080808",
          }}
        >
          Utilizar no Caixa
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const AdminDialog: React.FC = () => {
  const {
    isAdminOpen,
    closeAdmin,
    allAlerts,
    updateAlertStatus,
    dispatchNeighborhood,
    adminName,
    setAdminName,
    adminCity,
    setAdminCity,
    adminPhone,
    setAdminPhone,
    adminService,
    setAdminService,
    adminAvailability,
    setAdminAvailability,
    adminTarget,
    setAdminTarget,
    adminStatus,
    setAdminStatus,
    adminChannels,
    setAdminChannels,
    saveAdminCentral,
    theme,
    isDarkMode,
  } = useMaxSeg();

  const [selectedNeighborhood, setSelectedNeighborhood] = useState("Todos");

  if (!isAdminOpen) return null;

  const neighborhoods = [
    "Todos",
    "Centro",
    "Pinheiros",
    "Santa Bárbara",
    "Vila Nova",
    "Jardim Paraíso",
  ];

  const filteredAlerts =
    selectedNeighborhood === "Todos"
      ? allAlerts
      : allAlerts.filter(
          (a) =>
            a.neighborhood.toLowerCase() === selectedNeighborhood.toLowerCase()
        );

  const sectorVehicle =
    selectedNeighborhood === "Centro"
      ? "Viatura Tática #01 (Setor Centro · modo de teste)"
      : selectedNeighborhood === "Pinheiros"
      ? "Viatura Rápida #02 (Setor Norte · modo de teste)"
      : selectedNeighborhood === "Santa Bárbara"
      ? "Viatura Tática #03 (Setor Sul · modo de teste)"
      : selectedNeighborhood === "Vila Nova"
      ? "Viatura Apoio #04 (Setor Leste · modo de teste)"
      : selectedNeighborhood === "Jardim Paraíso"
      ? "Viatura Preventiva #02 (Setor Jardim Paraíso · modo de teste)"
      : "Unidades de setor em configuração (modo de teste)";

  const getStatusColor = (status: SosStatusKey) => {
    switch (status) {
      case "RECEIVED":
        return BRAND_COLORS.red;
      case "DISPATCHING":
        return BRAND_COLORS.gold;
      case "ENROUTE":
        return BRAND_COLORS.blue;
      case "ARRIVED":
        return BRAND_COLORS.success;
      default:
        return theme.textMuted;
    }
  };

  return (
    <ModalBackdrop onDismiss={closeAdmin} testId="admin_dialog">
      <div
        className="p-4 sm:p-5 flex flex-col max-h-[90vh]"
        style={{
          backgroundColor: theme.panel,
          border: `1px solid ${theme.border}`,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: theme.border }}>
          <div className="flex items-center gap-2.5">
            <MaxIconBox color={BRAND_COLORS.gold} size={36}>
              <ShieldAlert className="w-5 h-5" />
            </MaxIconBox>
            <div>
              <div
                className="text-[16px] font-black"
                style={{ color: theme.textPrimary }}
              >
                Central Max Apiahy
              </div>
              <div
                className="text-[11px] font-medium"
                style={{ color: BRAND_COLORS.success }}
              >
                Painel Operacional & Despacho
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAdmin}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
            style={{ color: theme.textMuted }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto py-3.5 space-y-4 pr-1">
          {/* Summary Metrics */}
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                label: "Protocolos",
                value: String(allAlerts.length),
                color: BRAND_COLORS.gold,
              },
              {
                label: "Críticos",
                value: String(
                  allAlerts.filter((a) => a.priority === "critical").length
                ),
                color: BRAND_COLORS.red,
              },
              {
                label: "Status Central",
                value: adminStatus.toUpperCase(),
                color:
                  adminStatus === "online"
                    ? BRAND_COLORS.success
                    : BRAND_COLORS.red,
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl p-2.5 text-center"
                style={{
                  backgroundColor: theme.carbon,
                  border: `1px solid ${theme.border}`,
                }}
              >
                <div
                  className="text-[16px] font-black tabular-nums"
                  style={{ color: m.color }}
                >
                  {m.value}
                </div>
                <div
                  className="text-[9px] mt-0.5"
                  style={{ color: theme.textMuted }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Filter by Neighborhood */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-[11px] font-bold tracking-wider"
                style={{ color: BRAND_COLORS.gold }}
              >
                FILTRO POR BAIRRO EM APIAÍ
              </span>
              <span
                className="text-[10.5px] tabular-nums"
                style={{ color: theme.textMuted }}
              >
                {filteredAlerts.length} alerta(s)
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {neighborhoods.map((bairro) => {
                const count =
                  bairro === "Todos"
                    ? allAlerts.length
                    : allAlerts.filter(
                        (a) =>
                          a.neighborhood.toLowerCase() === bairro.toLowerCase()
                      ).length;
                const isSelected = selectedNeighborhood === bairro;
                return (
                  <button
                    key={bairro}
                    type="button"
                    onClick={() => setSelectedNeighborhood(bairro)}
                    className="px-3 py-1.5 rounded-full flex items-center gap-1 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: isSelected
                        ? BRAND_COLORS.gold
                        : theme.panel,
                      border: `1px solid ${
                        isSelected ? BRAND_COLORS.gold : theme.border
                      }`,
                      color: isSelected ? "#080808" : theme.textPrimary,
                    }}
                  >
                    {bairro !== "Todos" && (
                      <MapPin
                        className="w-3 h-3"
                        style={{
                          color: isSelected ? "#080808" : BRAND_COLORS.gold,
                        }}
                      />
                    )}
                    <span>
                      {bairro} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sector Patrol Info Card */}
            <MaxCard
              className="mt-2.5"
              backgroundColor={
                isDarkMode ? "#181510" : `${BRAND_COLORS.goldLight}33`
              }
              borderColor={`${BRAND_COLORS.gold}59`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Car
                      className="w-4 h-4 shrink-0"
                      style={{ color: BRAND_COLORS.gold }}
                    />
                    <span
                      className="text-[10px] font-black tracking-wider uppercase"
                      style={{ color: BRAND_COLORS.gold }}
                    >
                      {selectedNeighborhood === "Todos"
                        ? "COBERTURA TOTAL APIAÍ"
                        : `SETOR ${selectedNeighborhood}`}
                    </span>
                  </div>
                  <div
                    className="text-[11.5px] font-semibold mt-0.5"
                    style={{ color: theme.textPrimary }}
                  >
                    {sectorVehicle}
                  </div>
                </div>

                {selectedNeighborhood !== "Todos" && (
                  <button
                    type="button"
                    onClick={() => dispatchNeighborhood(selectedNeighborhood)}
                    className="px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: BRAND_COLORS.gold,
                      color: "#080808",
                    }}
                  >
                    Despachar {selectedNeighborhood}
                  </button>
                )}
              </div>
            </MaxCard>
          </div>

          {/* Alerts List */}
          <div className="space-y-2.5">
            {filteredAlerts.length === 0 ? (
              <div
                className="rounded-xl p-5 text-center text-[12px]"
                style={{
                  backgroundColor: theme.carbon,
                  color: theme.textMuted,
                }}
              >
                {selectedNeighborhood === "Todos"
                  ? "Nenhum alerta ativo no momento."
                  : `Nenhuma ocorrência registrada no bairro ${selectedNeighborhood}.`}
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <MaxCard
                  key={alert.alertId}
                  borderColor={
                    alert.priority === "critical"
                      ? `${BRAND_COLORS.red}80`
                      : theme.border
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[13px] font-black"
                          style={{ color: BRAND_COLORS.gold }}
                        >
                          {alert.alertId}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold"
                          style={{
                            backgroundColor: `${BRAND_COLORS.gold}26`,
                            color: BRAND_COLORS.gold,
                          }}
                        >
                          <MapPin className="w-2.5 h-2.5" />
                          {alert.neighborhood}
                        </span>
                      </div>
                      <div
                        className="text-[11.5px] mt-0.5"
                        style={{ color: theme.textPrimary }}
                      >
                        {alert.userName} ·{" "}
                        {EMERGENCY_TYPE_LABELS[alert.emergencyType]}
                      </div>
                    </div>

                    <MaxPill
                      text={alert.status}
                      color={getStatusColor(alert.status)}
                    />
                  </div>

                  {alert.latitude !== null && alert.longitude !== null && (
                    <div
                      className="text-[10.5px] mt-1 tabular-nums"
                      style={{ color: theme.textMuted }}
                    >
                      Local: {formatSosCoordinates(alert.latitude, alert.longitude)}{" "}
                      (±{Math.round(alert.accuracy ?? 8)}m)
                    </div>
                  )}

                  {/* Status Transition Action Buttons */}
                  <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
                    {alert.status === "RECEIVED" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateAlertStatus(alert.alertId, "DISPATCHING")
                        }
                        className="flex-1 py-1.5 px-2 rounded-md text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: `${BRAND_COLORS.gold}2E`,
                          border: `1px solid ${BRAND_COLORS.gold}99`,
                          color: BRAND_COLORS.gold,
                        }}
                      >
                        Despachar
                      </button>
                    )}
                    {alert.status === "DISPATCHING" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateAlertStatus(alert.alertId, "ENROUTE")
                        }
                        className="flex-1 py-1.5 px-2 rounded-md text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: `${BRAND_COLORS.blue}2E`,
                          border: `1px solid ${BRAND_COLORS.blue}99`,
                          color: BRAND_COLORS.blue,
                        }}
                      >
                        A caminho
                      </button>
                    )}
                    {alert.status === "ENROUTE" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateAlertStatus(alert.alertId, "ARRIVED")
                        }
                        className="flex-1 py-1.5 px-2 rounded-md text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: `${BRAND_COLORS.success}2E`,
                          border: `1px solid ${BRAND_COLORS.success}99`,
                          color: BRAND_COLORS.success,
                        }}
                      >
                        No local
                      </button>
                    )}
                    {alert.status !== "CLOSED" && alert.status !== "CANCELED" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            updateAlertStatus(alert.alertId, "CLOSED")
                          }
                          className="flex-1 py-1.5 px-2 rounded-md text-[10px] font-bold cursor-pointer"
                          style={{
                            backgroundColor: "#9E9E9E2E",
                            border: "1px solid #9E9E9E99",
                            color: "#A1A1AA",
                          }}
                        >
                          Encerrar
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateAlertStatus(alert.alertId, "CANCELED")
                          }
                          className="flex-1 py-1.5 px-2 rounded-md text-[10px] font-bold cursor-pointer"
                          style={{
                            backgroundColor: `${BRAND_COLORS.red}2E`,
                            border: `1px solid ${BRAND_COLORS.red}99`,
                            color: BRAND_COLORS.red,
                          }}
                        >
                          Cancelar
                        </button>
                      </>
                    )}
                  </div>
                </MaxCard>
              ))
            )}
          </div>

          {/* Central Profile Settings Form */}
          <div className="pt-2 space-y-2.5">
            <div
              className="text-[11px] font-bold tracking-wider"
              style={{ color: BRAND_COLORS.gold }}
            >
              CONFIGURAÇÕES DA CENTRAL
            </div>

            <div>
              <label
                className="block text-[10px] font-semibold mb-1"
                style={{ color: theme.textMuted }}
              >
                Nome da Central
              </label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                style={{
                  backgroundColor: theme.carbon,
                  border: `1px solid ${theme.border}`,
                  color: theme.textPrimary,
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  className="block text-[10px] font-semibold mb-1"
                  style={{ color: theme.textMuted }}
                >
                  Cidade / Região
                </label>
                <input
                  type="text"
                  value={adminCity}
                  onChange={(e) => setAdminCity(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                  style={{
                    backgroundColor: theme.carbon,
                    border: `1px solid ${theme.border}`,
                    color: theme.textPrimary,
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-[10px] font-semibold mb-1"
                  style={{ color: theme.textMuted }}
                >
                  Telefone / Ramal
                </label>
                <input
                  type="text"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                  style={{
                    backgroundColor: theme.carbon,
                    border: `1px solid ${theme.border}`,
                    color: theme.textPrimary,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  className="block text-[10px] font-semibold mb-1"
                  style={{ color: theme.textMuted }}
                >
                  Serviço
                </label>
                <input
                  type="text"
                  value={adminService}
                  onChange={(e) => setAdminService(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                  style={{
                    backgroundColor: theme.carbon,
                    border: `1px solid ${theme.border}`,
                    color: theme.textPrimary,
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-[10px] font-semibold mb-1"
                  style={{ color: theme.textMuted }}
                >
                  Disponibilidade
                </label>
                <input
                  type="text"
                  value={adminAvailability}
                  onChange={(e) => setAdminAvailability(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                  style={{
                    backgroundColor: theme.carbon,
                    border: `1px solid ${theme.border}`,
                    color: theme.textPrimary,
                  }}
                />
              </div>
            </div>

            <div>
              <label
                className="block text-[10px] font-semibold mb-1"
                style={{ color: theme.textMuted }}
              >
                Meta de Resposta
              </label>
              <input
                type="text"
                value={adminTarget}
                onChange={(e) => setAdminTarget(e.target.value)}
                className="w-full h-10 px-3 rounded-xl text-[12px] outline-none"
                style={{
                  backgroundColor: theme.carbon,
                  border: `1px solid ${theme.border}`,
                  color: theme.textPrimary,
                }}
              />
            </div>

            <div>
              <div
                className="text-[10.5px] font-semibold mb-1.5"
                style={{ color: theme.textMuted }}
              >
                Status Operacional:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["online", "Online"],
                    ["degraded", "Atenção"],
                    ["offline", "Offline"],
                  ] as const
                ).map(([st, lbl]) => {
                  const isSelected = adminStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setAdminStatus(st)}
                      className="py-2 px-3 rounded-lg text-[11px] font-bold cursor-pointer"
                      style={{
                        backgroundColor: isSelected
                          ? BRAND_COLORS.gold
                          : theme.panel,
                        border: `1px solid ${
                          isSelected ? BRAND_COLORS.gold : theme.border
                        }`,
                        color: isSelected ? "#080808" : theme.textPrimary,
                      }}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                className="block text-[10px] font-semibold mb-1"
                style={{ color: theme.textMuted }}
              >
                Canais de Atendimento (um por linha)
              </label>
              <textarea
                rows={3}
                value={adminChannels}
                onChange={(e) => setAdminChannels(e.target.value)}
                className="w-full p-2.5 rounded-xl text-[12px] outline-none resize-none"
                style={{
                  backgroundColor: theme.carbon,
                  border: `1px solid ${theme.border}`,
                  color: theme.textPrimary,
                }}
              />
            </div>

            <button
              type="button"
              onClick={saveAdminCentral}
              className="w-full h-11 rounded-xl text-[13px] font-bold cursor-pointer transition-transform active:scale-[0.99]"
              style={{
                backgroundColor: BRAND_COLORS.gold,
                color: "#080808",
              }}
            >
              Salvar Configurações
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};
