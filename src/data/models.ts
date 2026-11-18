import {
  CENTRAL_MAX_PROFILE,
  EmergencyContact,
  EmergencyType,
  SOS_MAX_ATTEMPTS,
  SOS_PRIORITY_RULES,
  SosPriority,
  UserProfileInput,
  filterByCategory,
  formatSosCoordinates,
  getMaxAiReply,
  getSosPriority,
  getSosRetryDelayMs,
  isSosHoldComplete,
  validateEmergencyContact,
  validateUserProfile,
} from "../../shared/max-seg";

export {
  CENTRAL_MAX_PROFILE,
  SOS_MAX_ATTEMPTS,
  SOS_PRIORITY_RULES,
  filterByCategory,
  formatSosCoordinates,
  getMaxAiReply,
  getSosPriority,
  getSosRetryDelayMs,
  isSosHoldComplete,
  validateEmergencyContact,
  validateUserProfile,
};

export type { EmergencyContact, EmergencyType, SosPriority, UserProfileInput };

export type MainTab = "home" | "wallet" | "affiliate" | "club" | "pins" | "telemedicine";

export type SosStatusKey = "IDLE" | "RECEIVED" | "DISPATCHING" | "ENROUTE" | "ARRIVED" | "CLOSED" | "CANCELED";

export const SOS_STATUS_INFO: Record<SosStatusKey, { title: string; body: string; stepIndex: number }> = {
  IDLE: { title: "", body: "", stepIndex: 0 },
  RECEIVED: {
    title: "Central Max recebeu o alerta",
    body: "Protocolo registrado e equipe sendo acionada.",
    stepIndex: 1,
  },
  DISPATCHING: {
    title: "Pronta resposta despachada",
    body: "A equipe mais próxima está se preparando para sair.",
    stepIndex: 2,
  },
  ENROUTE: {
    title: "Equipe a caminho",
    body: "A Central Max acompanha o deslocamento em tempo real.",
    stepIndex: 3,
  },
  ARRIVED: {
    title: "Equipe chegou ao local",
    body: "A pronta resposta confirmou atendimento no endereço.",
    stepIndex: 4,
  },
  CLOSED: {
    title: "Protocolo encerrado",
    body: "O atendimento foi concluído com sucesso.",
    stepIndex: 5,
  },
  CANCELED: {
    title: "Alerta cancelado",
    body: "A Central Max encerrou a pronta resposta com segurança.",
    stepIndex: -1,
  },
};

export const EMERGENCY_TYPE_LABELS: Record<EmergencyType, string> = {
  security: "Segurança",
  medical: "Saúde",
  fire: "Incêndio",
  accident: "Acidente",
  other: "Outra",
};

export interface CentralProfile {
  id: string;
  name: string;
  city: string;
  phone: string;
  service: string;
  availability: string;
  responseTarget: string;
  channels: string[];
  status: "online" | "degraded" | "offline";
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  contacts: EmergencyContact[];
  central: {
    name: string;
    phone: string;
  };
}

export interface SosAlert {
  alertId: string;
  emergencyType: EmergencyType;
  priority: SosPriority;
  status: SosStatusKey;
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  createdAt: number;
  contactsNotified: number;
  userName: string;
  userEmail: string;
  neighborhood: string;
}

export interface Merchant {
  id: string;
  name: string;
  category: "farmacia" | "posto" | "mercado" | "vestuario";
  tag: string;
  discount: string;
  color: string;
}

export interface PatrolLog {
  title: string;
  time: string;
  body: string;
  color: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  body: string;
  isUnlocked: boolean;
  color: string;
  iconName: "shield" | "eye" | "heart" | "store" | "users" | "award";
}

export interface AffiliateLevel {
  id: string;
  title: string;
  people: string;
  value: string;
  color: string;
  members: string[];
}

export type AffiliatePillarKey = "maxseg" | "max_saude" | "max_beneficios";

export type AffiliateStatus = "pending" | "active" | "suspended";
export type AffiliateReferralStatus = "registered" | "qualified" | "rejected";
export type AffiliateCommissionStatus = "pending" | "approved" | "paid" | "canceled";

export interface AffiliateAccount {
  id: number;
  userId: number;
  referralCode: string;
  status: AffiliateStatus;
  pillars: AffiliatePillarKey[];
  createdAt: string;
  updatedAt: string;
}

export interface AffiliateReferralRecord {
  id: number;
  affiliateId: number;
  referredUserId: number;
  pillar: AffiliatePillarKey;
  status: AffiliateReferralStatus;
  createdAt: string;
}

export interface AffiliateCommissionRecord {
  id: number;
  affiliateId: number;
  referralId: number;
  pillar: AffiliatePillarKey;
  amountCents: number;
  status: AffiliateCommissionStatus;
  sourceReference: string;
  createdAt: string;
  updatedAt: string;
}

export interface AffiliateInvite {
  referralCode: string;
  pillar: AffiliatePillarKey;
  capturedAt: number;
}

export const AFFILIATE_INVITE_STORAGE_KEY = "max-seg.affiliate-invite.v1";
export const AFFILIATE_INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function isValidReferralCode(code: string): boolean {
  return /^[A-F0-9]{12}$/.test(code.trim().toUpperCase());
}

export function isAffiliateInvite(value: unknown): value is AffiliateInvite {
  if (!value || typeof value !== "object") return false;
  const invite = value as Partial<AffiliateInvite>;
  return (
    typeof invite.referralCode === "string" &&
    /^[A-F0-9]{12}$/.test(invite.referralCode) &&
    ["maxseg", "max_saude", "max_beneficios"].includes(invite.pillar ?? "") &&
    typeof invite.capturedAt === "number" &&
    Number.isFinite(invite.capturedAt) &&
    invite.capturedAt <= Date.now() &&
    Date.now() - invite.capturedAt <= AFFILIATE_INVITE_TTL_MS
  );
}

export function parseAffiliateInvite(url: string): AffiliateInvite | null {
  try {
    const parsed = new URL(url);
    const referralCode = (parsed.searchParams.get("ref") ?? "").toUpperCase();
    const pillar = parsed.searchParams.get("pillar") as AffiliatePillarKey | null;
    const invite = { referralCode, pillar: pillar ?? ("" as AffiliatePillarKey), capturedAt: Date.now() };
    return isAffiliateInvite(invite) ? invite : null;
  } catch {
    return null;
  }
}

export function generateReferralCode12Hex(): string {
  const hexChars = "0123456789ABCDEF";
  let result = "";
  for (let i = 0; i < 12; i += 1) {
    result += hexChars[Math.floor(Math.random() * 16)];
  }
  return result;
}

export interface ChatMessage {
  id: string;
  fromUser: boolean;
  text: string;
  timestamp: number;
}

export const BRAND_COLORS = {
  bordo: "#800020",
  bordoLight: "#A31236",
  gold: "#D4AF37",
  goldLight: "#F3E5AB",
  success: "#34D399",
  blue: "#60A5FA",
  red: "#F87171",
  purple: "#C084FC",
} as const;

export interface MaxSegThemeColors {
  isDark: boolean;
  bg: string;
  carbon: string;
  panel: string;
  panelSurface: string;
  border: string;
  textPrimary: string;
  textMuted: string;
}

export const DARK_THEME_COLORS: MaxSegThemeColors = {
  isDark: true,
  bg: "#080808",
  carbon: "#121212",
  panel: "#171717",
  panelSurface: "#1E1E1E",
  border: "#2A2A2A",
  textPrimary: "#F8FAFC",
  textMuted: "#A1A1AA",
};

export const LIGHT_THEME_COLORS: MaxSegThemeColors = {
  isDark: false,
  bg: "#F8FAFC",
  carbon: "#F1F5F9",
  panel: "#FFFFFF",
  panelSurface: "#F8FAFC",
  border: "#E2E8F0",
  textPrimary: "#0F172A",
  textMuted: "#64748B",
};

export const INITIAL_MERCHANTS: Merchant[] = [
  {
    id: "1",
    name: "Drogaria Central Apiaí",
    category: "farmacia",
    tag: "Farmácias",
    discount: "10% a 70% de desconto",
    color: BRAND_COLORS.blue,
  },
  {
    id: "2",
    name: "Posto de Serviços Apiaí",
    category: "posto",
    tag: "Combustível",
    discount: "R$ 0,15 de desconto por litro",
    color: BRAND_COLORS.gold,
  },
  {
    id: "3",
    name: "Supermercado Regional",
    category: "mercado",
    tag: "Supermercados",
    discount: "Ofertas e encarte semanal",
    color: BRAND_COLORS.success,
  },
  {
    id: "4",
    name: "Loja de Modas Apiaí",
    category: "vestuario",
    tag: "Vestuário",
    discount: "10% a 20% à vista",
    color: BRAND_COLORS.purple,
  },
];

export const INITIAL_PATROLS: PatrolLog[] = [
  {
    title: "Patrulha noturna preventiva",
    time: "03:42",
    body: "Viatura Max #02 realizou varredura no seu perímetro cadastrado.",
    color: BRAND_COLORS.success,
  },
  {
    title: "Check-in pronta resposta",
    time: "Ontem, 22:15",
    body: "Comércio afiliado verificado no Centro de Apiaí.",
    color: BRAND_COLORS.blue,
  },
];

export const INITIAL_BADGES: BadgeItem[] = [
  {
    id: "1",
    title: "Casa protegida",
    body: "Primeira ronda cadastrada",
    isUnlocked: true,
    color: BRAND_COLORS.success,
    iconName: "shield",
  },
  {
    id: "2",
    title: "Olho vivo",
    body: "7 rondas acompanhadas",
    isUnlocked: true,
    color: BRAND_COLORS.blue,
    iconName: "eye",
  },
  {
    id: "3",
    title: "Cuidado Max",
    body: "Primeira consulta realizada",
    isUnlocked: false,
    color: BRAND_COLORS.bordoLight,
    iconName: "heart",
  },
  {
    id: "4",
    title: "Apiaí parceiro",
    body: "3 descontos utilizados",
    isUnlocked: false,
    color: BRAND_COLORS.gold,
    iconName: "store",
  },
  {
    id: "5",
    title: "Rede que cresce",
    body: "Indique um novo afiliado",
    isUnlocked: false,
    color: BRAND_COLORS.purple,
    iconName: "users",
  },
  {
    id: "6",
    title: "Supervisor Ouro",
    body: "Meta em andamento",
    isUnlocked: false,
    color: BRAND_COLORS.gold,
    iconName: "award",
  },
];

export const INITIAL_AFFILIATE_LEVELS: AffiliateLevel[] = [
  {
    id: "n1",
    title: "1º Nível · Vendas diretas (15%)",
    people: "15 clientes diretos ativos",
    value: "R$ 449,70/mês",
    color: BRAND_COLORS.bordoLight,
    members: [
      "Drogaria Central Apiaí · +R$ 29,98",
      "Posto de Serviços Apiaí · +R$ 29,98",
      "Roberto M. Santos · +R$ 17,98",
    ],
  },
  {
    id: "n2",
    title: "2º Nível · Indicações (7%)",
    people: "9 clientes na rede",
    value: "R$ 219,90/mês",
    color: BRAND_COLORS.blue,
    members: [
      "Ana P. Rodrigues · +R$ 24,90",
      "Mercado Regional · +R$ 19,98",
    ],
  },
  {
    id: "n3",
    title: "3º Nível · Expansão (3%)",
    people: "4 clientes na rede",
    value: "R$ 99,90/mês",
    color: BRAND_COLORS.gold,
    members: ["Equipe Max Apiaí · +R$ 19,98"],
  },
];

export const INITIAL_ALERTS: SosAlert[] = [
  {
    alertId: "SOS-8842-AP",
    emergencyType: "security",
    priority: "critical",
    status: "RECEIVED",
    latitude: -24.51235,
    longitude: -48.8422,
    accuracy: 8.5,
    createdAt: Date.now() - 180000,
    contactsNotified: 2,
    userName: "Carlos Ed. Silva",
    userEmail: "carlos.silva@email.com",
    neighborhood: "Centro",
  },
  {
    alertId: "SOS-7120-AP",
    emergencyType: "medical",
    priority: "high",
    status: "DISPATCHING",
    latitude: -24.5089,
    longitude: -48.8354,
    accuracy: 12.0,
    createdAt: Date.now() - 420000,
    contactsNotified: 1,
    userName: "Marcos Vinicius",
    userEmail: "marcos.v@email.com",
    neighborhood: "Pinheiros",
  },
  {
    alertId: "SOS-5541-AP",
    emergencyType: "security",
    priority: "medium",
    status: "ENROUTE",
    latitude: -24.5211,
    longitude: -48.851,
    accuracy: 9.0,
    createdAt: Date.now() - 780000,
    contactsNotified: 1,
    userName: "Drogaria Central (Comércio)",
    userEmail: "contato@drogaria.com",
    neighborhood: "Santa Bárbara",
  },
  {
    alertId: "SOS-3912-AP",
    emergencyType: "other",
    priority: "low",
    status: "ARRIVED",
    latitude: -24.5052,
    longitude: -48.829,
    accuracy: 15.0,
    createdAt: Date.now() - 1200000,
    contactsNotified: 0,
    userName: "Juliana Alencar",
    userEmail: "juliana.a@email.com",
    neighborhood: "Vila Nova",
  },
];
