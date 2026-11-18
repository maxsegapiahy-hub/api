import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  AFFILIATE_INVITE_STORAGE_KEY,
  AffiliateAccount,
  AffiliateCommissionRecord,
  AffiliateInvite,
  AffiliateLevel,
  AffiliatePillarKey,
  AffiliateReferralRecord,
  BadgeItem,
  CENTRAL_MAX_PROFILE,
  CentralProfile,
  ChatMessage,
  DARK_THEME_COLORS,
  EmergencyContact,
  EmergencyType,
  INITIAL_AFFILIATE_LEVELS,
  INITIAL_ALERTS,
  INITIAL_BADGES,
  INITIAL_MERCHANTS,
  INITIAL_PATROLS,
  LIGHT_THEME_COLORS,
  MainTab,
  MaxSegThemeColors,
  Merchant,
  PatrolLog,
  SOS_STATUS_INFO,
  SosAlert,
  SosStatusKey,
  UserProfile,
  filterByCategory,
  generateReferralCode12Hex,
  getMaxAiReply,
  getSosPriority,
  isAffiliateInvite,
  isValidReferralCode,
  parseAffiliateInvite,
  validateUserProfile,
} from "../data/models";

const PROFILE_STORAGE_KEY = "max-seg.user-profile.v1";
const CENTRAL_STORAGE_KEY = "max-seg.central-profile.v2";
const THEME_STORAGE_KEY = "max-seg.is-dark-mode.v1";
const BALANCE_STORAGE_KEY = "max-seg.commission-balance.v1";
const AFFILIATE_ACCOUNT_STORAGE_KEY = "max-seg.affiliate-account.v1";
const AFFILIATE_REFERRALS_STORAGE_KEY = "max-seg.affiliate-referrals.v1";
const AFFILIATE_COMMISSIONS_STORAGE_KEY = "max-seg.affiliate-commissions.v1";

const DEFAULT_AFFILIATE_ACCOUNT: AffiliateAccount = {
  id: 1,
  userId: 1,
  referralCode: "8F4A2C91E0B7",
  status: "active",
  pillars: ["maxseg", "max_saude", "max_beneficios"],
  createdAt: "2026-09-15T10:00:00.000Z",
  updatedAt: "2026-10-01T14:30:00.000Z",
};

const DEFAULT_AFFILIATE_REFERRALS: AffiliateReferralRecord[] = [
  {
    id: 101,
    affiliateId: 1,
    referredUserId: 201,
    pillar: "maxseg",
    status: "qualified",
    createdAt: "2026-09-28T11:20:00.000Z",
  },
  {
    id: 102,
    affiliateId: 1,
    referredUserId: 202,
    pillar: "max_saude",
    status: "qualified",
    createdAt: "2026-10-01T15:10:00.000Z",
  },
  {
    id: 103,
    affiliateId: 1,
    referredUserId: 203,
    pillar: "max_beneficios",
    status: "registered",
    createdAt: "2026-10-04T09:45:00.000Z",
  },
];

const DEFAULT_AFFILIATE_COMMISSIONS: AffiliateCommissionRecord[] = [
  {
    id: 501,
    affiliateId: 1,
    referralId: 101,
    pillar: "maxseg",
    amountCents: 2998,
    status: "paid",
    sourceReference: "ADESAO-MAXSEG-8841",
    createdAt: "2026-09-29T16:00:00.000Z",
    updatedAt: "2026-09-30T10:00:00.000Z",
  },
  {
    id: 502,
    affiliateId: 1,
    referralId: 102,
    pillar: "max_saude",
    amountCents: 2490,
    status: "approved",
    sourceReference: "ADESAO-SAUDE-7732",
    createdAt: "2026-10-02T13:15:00.000Z",
    updatedAt: "2026-10-03T09:00:00.000Z",
  },
];

const DEFAULT_USER_PROFILE: UserProfile = {
  name: "Carlos Ed. Silva",
  email: "carlos.silva@email.com",
  phone: "(15) 99888-7766",
  contacts: [
    {
      name: "Ana Silva",
      phone: "(15) 98888-7777",
      relationship: "Irmã",
      isPrimary: true,
    },
  ],
  central: {
    name: CENTRAL_MAX_PROFILE.name,
    phone: CENTRAL_MAX_PROFILE.phone,
  },
};

const DEFAULT_CENTRAL_PROFILE: CentralProfile = {
  id: CENTRAL_MAX_PROFILE.id,
  name: CENTRAL_MAX_PROFILE.name,
  city: CENTRAL_MAX_PROFILE.city,
  phone: CENTRAL_MAX_PROFILE.phone,
  service: CENTRAL_MAX_PROFILE.service,
  availability: CENTRAL_MAX_PROFILE.availability,
  responseTarget: CENTRAL_MAX_PROFILE.responseTarget,
  channels: [...CENTRAL_MAX_PROFILE.channels],
  status: CENTRAL_MAX_PROFILE.status,
};

interface MaxSegContextValue {
  // Theme
  isDarkMode: boolean;
  theme: MaxSegThemeColors;
  toggleTheme: () => void;
  setDarkMode: (isDark: boolean) => void;

  // Navigation
  currentTab: MainTab;
  setTab: (tab: MainTab) => void;

  // Data
  userProfile: UserProfile;
  centralProfile: CentralProfile;
  activeAlert: SosAlert | null;
  allAlerts: SosAlert[];
  chatMessages: ChatMessage[];
  commissionBalance: number;
  merchants: Merchant[];
  filteredMerchants: Merchant[];
  patrols: PatrolLog[];
  badges: BadgeItem[];
  affiliateLevels: AffiliateLevel[];

  // Filters & Selections
  selectedEmergencyType: EmergencyType;
  setEmergencyType: (type: EmergencyType) => void;
  selectedCategory: string;
  setCategory: (category: string) => void;

  // Modals
  isSosPickerOpen: boolean;
  openSosPicker: () => void;
  closeSosPicker: () => void;
  isSosCancelOpen: boolean;
  openCancelSos: () => void;
  closeCancelSos: () => void;
  isProfileOpen: boolean;
  openProfile: () => void;
  closeProfile: () => void;
  isAiOpen: boolean;
  openAi: () => void;
  closeAi: () => void;
  isPixOpen: boolean;
  openPix: () => void;
  closePix: () => void;
  isQrOpen: boolean;
  openQr: () => void;
  closeQr: () => void;
  selectedCoupon: Merchant | null;
  openCoupon: (merchant: Merchant) => void;
  closeCoupon: () => void;
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;

  // SOS Actions
  confirmSos: () => void;
  confirmCancelSos: () => void;
  updateAlertStatus: (alertId: string, status: SosStatusKey) => void;
  dispatchNeighborhood: (neighborhood: string) => void;

  // Profile Edit State & Actions
  editName: string;
  setEditName: (val: string) => void;
  editEmail: string;
  setEditEmail: (val: string) => void;
  editPhone: string;
  setEditPhone: (val: string) => void;
  editContacts: EmergencyContact[];
  addEmergencyContact: () => void;
  updateEmergencyContact: (
    index: number,
    name: string,
    phone: string,
    relationship: string,
    isPrimary: boolean
  ) => void;
  removeEmergencyContact: (index: number) => void;
  editCentralName: string;
  setEditCentralName: (val: string) => void;
  editCentralPhone: string;
  setEditCentralPhone: (val: string) => void;
  profileError: string | null;
  profileSuccess: boolean;
  saveProfile: () => void;

  // Admin Edit State & Actions
  adminName: string;
  setAdminName: (val: string) => void;
  adminCity: string;
  setAdminCity: (val: string) => void;
  adminPhone: string;
  setAdminPhone: (val: string) => void;
  adminService: string;
  setAdminService: (val: string) => void;
  adminAvailability: string;
  setAdminAvailability: (val: string) => void;
  adminTarget: string;
  setAdminTarget: (val: string) => void;
  adminStatus: "online" | "degraded" | "offline";
  setAdminStatus: (val: "online" | "degraded" | "offline") => void;
  adminChannels: string;
  setAdminChannels: (val: string) => void;
  saveAdminCentral: () => void;

  // AI & PIX Actions
  sendAiMessage: (text: string) => void;
  withdrawPix: (amount: number, pixKey?: string) => boolean;

  // Unified Affiliate Registration (feature/affiliate-single-registration)
  affiliateAccount: AffiliateAccount | null;
  affiliateReferrals: AffiliateReferralRecord[];
  affiliateCommissions: AffiliateCommissionRecord[];
  failedAffiliateInvite: AffiliateInvite | null;
  affiliateError: string;
  affiliateReferralError: string;
  registerAffiliate: (pillars: AffiliatePillarKey[]) => void;
  registerAffiliateReferral: (referralCode: string, pillar: AffiliatePillarKey) => void;
  shareAffiliateInvite: (pillar: AffiliatePillarKey) => void;
  resetAffiliateRegistrationMode: () => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const MaxSegContext = createContext<MaxSegContextValue | null>(null);

export const MaxSegProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [isDarkMode, setIsDarkModeState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const theme = isDarkMode ? DARK_THEME_COLORS : LIGHT_THEME_COLORS;

  // Navigation tab
  const [currentTab, setCurrentTab] = useState<MainTab>("home");

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserProfile;
        if (!validateUserProfile(parsed)) {
          if (parsed.central?.phone === "153") {
            return {
              ...parsed,
              central: {
                ...parsed.central,
                phone: CENTRAL_MAX_PROFILE.phone,
              },
            };
          }
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_USER_PROFILE;
  });

  // Central Profile
  const [centralProfile, setCentralProfile] = useState<CentralProfile>(() => {
    try {
      const saved = localStorage.getItem(CENTRAL_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CentralProfile;
    } catch {
      // ignore
    }
    return DEFAULT_CENTRAL_PROFILE;
  });

  // Commission balance
  const [commissionBalance, setCommissionBalance] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BALANCE_STORAGE_KEY);
      if (saved !== null) {
        const num = Number(saved);
        if (!Number.isNaN(num)) return num;
      }
    } catch {
      // ignore
    }
    return 1169.7;
  });

  // Alerts
  const [activeAlert, setActiveAlert] = useState<SosAlert | null>(null);
  const [allAlerts, setAllAlerts] = useState<SosAlert[]>(INITIAL_ALERTS);
  const progressionTimersRef = useRef<number[]>([]);

  // Chat messages
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      fromUser: false,
      text: "Olá, Carlos. Sou o Max IA. Posso ajudar com proteção, saúde ou benefícios em Apiaí.",
      timestamp: Date.now(),
    },
  ]);

  // Selections
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<EmergencyType>("security");
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");

  // Modals
  const [isSosPickerOpen, setIsSosPickerOpen] = useState(false);
  const [isSosCancelOpen, setIsSosCancelOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isPixOpen, setIsPixOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Merchant | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  }, []);

  // Profile form state
  const [editName, setEditName] = useState(userProfile.name);
  const [editEmail, setEditEmail] = useState(userProfile.email);
  const [editPhone, setEditPhone] = useState(userProfile.phone);
  const [editContacts, setEditContacts] = useState<EmergencyContact[]>(userProfile.contacts);
  const [editCentralName, setEditCentralName] = useState(userProfile.central.name);
  const [editCentralPhone, setEditCentralPhone] = useState(userProfile.central.phone);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Admin form state
  const [adminName, setAdminName] = useState(centralProfile.name);
  const [adminCity, setAdminCity] = useState(centralProfile.city);
  const [adminPhone, setAdminPhone] = useState(centralProfile.phone);
  const [adminService, setAdminService] = useState(centralProfile.service);
  const [adminAvailability, setAdminAvailability] = useState(centralProfile.availability);
  const [adminTarget, setAdminTarget] = useState(centralProfile.responseTarget);
  const [adminStatus, setAdminStatus] = useState<"online" | "degraded" | "offline">(centralProfile.status);
  const [adminChannels, setAdminChannels] = useState(centralProfile.channels.join("\n"));

  const setDarkMode = useCallback(
    (enabled: boolean) => {
      setIsDarkModeState(enabled);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(enabled));
      } catch {
        // ignore
      }
      showToast(
        enabled
          ? "Modo Escuro ativado (conforto para leitura noturna)"
          : "Modo Claro ativado (ótimo para o dia em Apiaí)"
      );
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setDarkMode(!isDarkMode);
  }, [isDarkMode, setDarkMode]);

  const clearProgressionTimers = useCallback(() => {
    progressionTimersRef.current.forEach((id) => window.clearTimeout(id));
    progressionTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearProgressionTimers();
  }, [clearProgressionTimers]);

  const updateAlertStatusInternal = useCallback((alertId: string, newStatus: SosStatusKey) => {
    setAllAlerts((prev) =>
      prev.map((a) => (a.alertId === alertId ? { ...a, status: newStatus } : a))
    );
    setActiveAlert((curr) => {
      if (!curr || curr.alertId !== alertId) return curr;
      if (newStatus === "CLOSED" || newStatus === "CANCELED") {
        return null;
      }
      return { ...curr, status: newStatus };
    });
  }, []);

  const updateAlertStatus = useCallback(
    (alertId: string, newStatus: SosStatusKey) => {
      updateAlertStatusInternal(alertId, newStatus);
      showToast(`Protocolo ${alertId} atualizado para ${SOS_STATUS_INFO[newStatus].title || newStatus}`);
    },
    [showToast, updateAlertStatusInternal]
  );

  const dispatchNeighborhood = useCallback(
    (neighborhood: string) => {
      let count = 0;
      setAllAlerts((prev) =>
        prev.map((a) => {
          if (
            a.neighborhood.toLowerCase() === neighborhood.toLowerCase() &&
            a.status === "RECEIVED"
          ) {
            count += 1;
            return { ...a, status: "DISPATCHING" };
          }
          return a;
        })
      );
      setActiveAlert((curr) => {
        if (
          curr &&
          curr.neighborhood.toLowerCase() === neighborhood.toLowerCase() &&
          curr.status === "RECEIVED"
        ) {
          return { ...curr, status: "DISPATCHING" };
        }
        return curr;
      });
      if (count > 0) {
        showToast(`${count} protocolo(s) em ${neighborhood} despachado(s)!`);
      } else {
        showToast(`Viatura tática em ronda prioritária no setor ${neighborhood}.`);
      }
    },
    [showToast]
  );

  const triggerSosAlert = useCallback(
    (type: EmergencyType, lat = -24.51235, lng = -48.8422, acc = 8.5) => {
      clearProgressionTimers();
      const priorityRule = getSosPriority(type);
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const alertId = `SOS-${randomNum}-AP`;
      const newAlert: SosAlert = {
        alertId,
        emergencyType: type,
        priority: priorityRule.priority,
        status: "RECEIVED",
        latitude: lat,
        longitude: lng,
        accuracy: acc,
        createdAt: Date.now(),
        contactsNotified: userProfile.contacts.length,
        userName: userProfile.name,
        userEmail: userProfile.email,
        neighborhood: "Centro",
      };

      setActiveAlert(newAlert);
      setAllAlerts((prev) => [newAlert, ...prev]);

      const t1 = window.setTimeout(() => {
        updateAlertStatusInternal(alertId, "DISPATCHING");
      }, 2500);
      const t2 = window.setTimeout(() => {
        updateAlertStatusInternal(alertId, "ENROUTE");
      }, 6000);
      const t3 = window.setTimeout(() => {
        updateAlertStatusInternal(alertId, "ARRIVED");
      }, 10000);

      progressionTimersRef.current = [t1, t2, t3];
      return newAlert;
    },
    [clearProgressionTimers, updateAlertStatusInternal, userProfile]
  );

  const confirmSos = useCallback(() => {
    setIsSosPickerOpen(false);
    // Try browser geolocation first with fast timeout, fallback to Apiaí coordinates
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const alert = triggerSosAlert(
            selectedEmergencyType,
            pos.coords.latitude,
            pos.coords.longitude,
            pos.coords.accuracy || 8.5
          );
          showToast(`Alerta ${alert.alertId} enviado para a Central Max!`);
        },
        () => {
          const alert = triggerSosAlert(selectedEmergencyType);
          showToast(`Alerta ${alert.alertId} enviado para a Central Max!`);
        },
        { timeout: 1200, maximumAge: 60000 }
      );
    } else {
      const alert = triggerSosAlert(selectedEmergencyType);
      showToast(`Alerta ${alert.alertId} enviado para a Central Max!`);
    }
  }, [selectedEmergencyType, showToast, triggerSosAlert]);

  const confirmCancelSos = useCallback(() => {
    if (!activeAlert) return;
    const alertId = activeAlert.alertId;
    clearProgressionTimers();
    updateAlertStatusInternal(alertId, "CANCELED");
    setActiveAlert(null);
    setIsSosCancelOpen(false);
    showToast(`Alerta ${alertId} cancelado com segurança.`);
  }, [activeAlert, clearProgressionTimers, showToast, updateAlertStatusInternal]);

  const openProfile = useCallback(() => {
    setEditName(userProfile.name);
    setEditEmail(userProfile.email);
    setEditPhone(userProfile.phone);
    setEditContacts(userProfile.contacts);
    setEditCentralName(userProfile.central.name);
    setEditCentralPhone(userProfile.central.phone);
    setProfileError(null);
    setProfileSuccess(false);
    setIsProfileOpen(true);
  }, [userProfile]);

  const saveProfile = useCallback(() => {
    const nextProfile: UserProfile = {
      name: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
      contacts: editContacts,
      central: {
        name: editCentralName.trim(),
        phone: editCentralPhone.trim(),
      },
    };
    const err = validateUserProfile(nextProfile);
    if (err) {
      setProfileError(err);
      setProfileSuccess(false);
      return;
    }
    setUserProfile(nextProfile);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // ignore
    }
    setProfileError(null);
    setProfileSuccess(true);
    showToast("Perfil salvo e sincronizado com a Central!");
  }, [editCentralName, editCentralPhone, editContacts, editEmail, editName, editPhone, showToast]);

  const addEmergencyContact = useCallback(() => {
    setEditContacts((prev) => {
      if (prev.length >= 3) return prev;
      return [...prev, { name: "", phone: "", relationship: "", isPrimary: prev.length === 0 }];
    });
  }, []);

  const updateEmergencyContact = useCallback(
    (index: number, name: string, phone: string, relationship: string, isPrimary: boolean) => {
      setEditContacts((prev) =>
        prev.map((c, i) => {
          if (i === index) {
            return { name, phone, relationship, isPrimary };
          }
          if (isPrimary) {
            return { ...c, isPrimary: false };
          }
          return c;
        })
      );
      setProfileError(null);
    },
    []
  );

  const removeEmergencyContact = useCallback((index: number) => {
    setEditContacts((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const openAdmin = useCallback(() => {
    setAdminName(centralProfile.name);
    setAdminCity(centralProfile.city);
    setAdminPhone(centralProfile.phone);
    setAdminService(centralProfile.service);
    setAdminAvailability(centralProfile.availability);
    setAdminTarget(centralProfile.responseTarget);
    setAdminStatus(centralProfile.status);
    setAdminChannels(centralProfile.channels.join("\n"));
    setIsAdminOpen(true);
  }, [centralProfile]);

  const saveAdminCentral = useCallback(() => {
    const channels = adminChannels
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const updated: CentralProfile = {
      id: centralProfile.id,
      name: adminName.trim() || CENTRAL_MAX_PROFILE.name,
      city: adminCity.trim() || CENTRAL_MAX_PROFILE.city,
      phone: adminPhone.trim() || CENTRAL_MAX_PROFILE.phone,
      service: adminService.trim() || CENTRAL_MAX_PROFILE.service,
      availability: adminAvailability.trim() || CENTRAL_MAX_PROFILE.availability,
      responseTarget: adminTarget.trim() || CENTRAL_MAX_PROFILE.responseTarget,
      channels: channels.length > 0 ? channels : [...CENTRAL_MAX_PROFILE.channels],
      status: adminStatus,
    };
    setCentralProfile(updated);
    try {
      localStorage.setItem(CENTRAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    showToast("Configurações da Central Max atualizadas!");
  }, [
    adminAvailability,
    adminChannels,
    adminCity,
    adminName,
    adminPhone,
    adminService,
    adminStatus,
    adminTarget,
    centralProfile.id,
    showToast,
  ]);

  const sendAiMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `u-${now}`,
      fromUser: true,
      text: trimmed,
      timestamp: now,
    };
    const replyMsg: ChatMessage = {
      id: `a-${now + 1}`,
      fromUser: false,
      text: getMaxAiReply(trimmed),
      timestamp: now + 1,
    };
    setChatMessages((prev) => [...prev, userMsg, replyMsg]);
  }, []);

  const withdrawPix = useCallback(
    (amount: number) => {
      if (amount <= 0 || amount > commissionBalance) {
        showToast("Saldo insuficiente para este saque.");
        return false;
      }
      const next = Number((commissionBalance - amount).toFixed(2));
      setCommissionBalance(next);
      try {
        localStorage.setItem(BALANCE_STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      setIsPixOpen(false);
      showToast(`Saque de R$ ${amount.toFixed(2).replace(".", ",")} via PIX solicitado!`);
      return true;
    },
    [commissionBalance, showToast]
  );

  // Unified Affiliate Registration State (feature/affiliate-single-registration)
  const [affiliateAccount, setAffiliateAccount] = useState<AffiliateAccount | null>(() => {
    try {
      const saved = localStorage.getItem(AFFILIATE_ACCOUNT_STORAGE_KEY);
      if (saved !== null) return JSON.parse(saved) as AffiliateAccount | null;
    } catch {
      // ignore
    }
    return DEFAULT_AFFILIATE_ACCOUNT;
  });

  const [affiliateReferrals, setAffiliateReferrals] = useState<AffiliateReferralRecord[]>(() => {
    try {
      const saved = localStorage.getItem(AFFILIATE_REFERRALS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AffiliateReferralRecord[];
    } catch {
      // ignore
    }
    return DEFAULT_AFFILIATE_REFERRALS;
  });

  const [affiliateCommissions, setAffiliateCommissions] = useState<AffiliateCommissionRecord[]>(() => {
    try {
      const saved = localStorage.getItem(AFFILIATE_COMMISSIONS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AffiliateCommissionRecord[];
    } catch {
      // ignore
    }
    return DEFAULT_AFFILIATE_COMMISSIONS;
  });

  const [pendingAffiliateInvite, setPendingAffiliateInvite] = useState<AffiliateInvite | null>(null);
  const [failedAffiliateInvite, setFailedAffiliateInvite] = useState<AffiliateInvite | null>(null);
  const [affiliateError, setAffiliateError] = useState<string>("");
  const [affiliateReferralError, setAffiliateReferralError] = useState<string>("");

  const registerAffiliate = useCallback(
    (pillars: AffiliatePillarKey[]) => {
      setAffiliateError("");
      if (pillars.length === 0) {
        setAffiliateError("Selecione ao menos um pilar para concluir o cadastro.");
        return;
      }
      const nowIso = new Date().toISOString();
      const nextAccount: AffiliateAccount = affiliateAccount
        ? {
            ...affiliateAccount,
            pillars: Array.from(new Set([...affiliateAccount.pillars, ...pillars])),
            updatedAt: nowIso,
          }
        : {
            id: 1,
            userId: 1,
            referralCode: generateReferralCode12Hex(),
            status: "active",
            pillars: Array.from(new Set(pillars)),
            createdAt: nowIso,
            updatedAt: nowIso,
          };

      setAffiliateAccount(nextAccount);
      try {
        localStorage.setItem(AFFILIATE_ACCOUNT_STORAGE_KEY, JSON.stringify(nextAccount));
      } catch {
        // ignore
      }
      showToast("Cadastro único de afiliado atualizado com sucesso!");
    },
    [affiliateAccount, showToast]
  );

  const resetAffiliateRegistrationMode = useCallback(() => {
    setAffiliateAccount(null);
    setAffiliateError("");
    try {
      localStorage.setItem(AFFILIATE_ACCOUNT_STORAGE_KEY, JSON.stringify(null));
    } catch {
      // ignore
    }
    showToast("Modo de novo cadastro único habilitado.");
  }, [showToast]);

  const registerAffiliateReferral = useCallback(
    (rawCode: string, pillar: AffiliatePillarKey) => {
      setAffiliateReferralError("");
      const code = rawCode.trim().toUpperCase();
      if (!isValidReferralCode(code)) {
        setAffiliateReferralError("Código de indicação inválido (use 12 caracteres hexadecimais A-F e 0-9).");
        return;
      }
      if (affiliateAccount && affiliateAccount.referralCode.toUpperCase() === code) {
        setAffiliateReferralError("Não é permitido indicar a própria conta");
        return;
      }

      // Idempotency & conflict check per pillar
      const existingOnPillar = affiliateReferrals.find(
        (item) => item.referredUserId === 999 && item.pillar === pillar
      );
      if (existingOnPillar) {
        setAffiliateReferralError("Já existe uma indicação registrada para sua conta neste pilar");
        return;
      }

      const newReferral: AffiliateReferralRecord = {
        id: Date.now(),
        affiliateId: affiliateAccount?.id ?? 1,
        referredUserId: 999,
        pillar,
        status: "registered",
        createdAt: new Date().toISOString(),
      };

      const nextReferrals = [newReferral, ...affiliateReferrals];
      setAffiliateReferrals(nextReferrals);
      try {
        localStorage.setItem(AFFILIATE_REFERRALS_STORAGE_KEY, JSON.stringify(nextReferrals));
        localStorage.removeItem(AFFILIATE_INVITE_STORAGE_KEY);
      } catch {
        // ignore
      }
      setFailedAffiliateInvite(null);
      setPendingAffiliateInvite(null);
      showToast("Indicação registrada! O código foi vinculado à sua conta para o pilar selecionado.");
    },
    [affiliateAccount, affiliateReferrals, showToast]
  );

  const shareAffiliateInvite = useCallback(
    (pillar: AffiliatePillarKey) => {
      if (!affiliateAccount?.referralCode || !affiliateAccount.pillars.includes(pillar)) return;
      const path = `/?ref=${encodeURIComponent(affiliateAccount.referralCode)}&pillar=${pillar}`;
      const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
      const pillarTitle =
        pillar === "maxseg" ? "MaxSeg" : pillar === "max_saude" ? "Max Saúde" : "Max Benefícios";
      const message = `Conheça a Max Apiahy. Use meu convite para ${pillarTitle}: ${url}`;
      try {
        void navigator.clipboard.writeText(url);
      } catch {
        // ignore
      }
      showToast(`Convite ${pillarTitle} copiado: ${message}`);
    },
    [affiliateAccount, showToast]
  );

  // Capture ?ref=...&pillar=... invite from URL with 7-day expiration & history cleanup
  useEffect(() => {
    if (typeof window === "undefined") return;
    const inviteFromUrl = parseAffiliateInvite(window.location.href);
    if (inviteFromUrl) {
      try {
        localStorage.setItem(AFFILIATE_INVITE_STORAGE_KEY, JSON.stringify(inviteFromUrl));
      } catch {
        // ignore
      }
      const current = new URL(window.location.href);
      current.searchParams.delete("ref");
      current.searchParams.delete("pillar");
      window.history.replaceState(
        window.history.state,
        "",
        `${current.pathname}${current.search}${current.hash}`
      );
      setPendingAffiliateInvite(inviteFromUrl);
      return;
    }

    try {
      const stored = localStorage.getItem(AFFILIATE_INVITE_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (isAffiliateInvite(parsed)) {
          setPendingAffiliateInvite(parsed);
        } else {
          localStorage.removeItem(AFFILIATE_INVITE_STORAGE_KEY);
        }
      }
    } catch {
      try {
        localStorage.removeItem(AFFILIATE_INVITE_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    if (!pendingAffiliateInvite) return;
    setCurrentTab("affiliate");
    if (
      affiliateAccount &&
      affiliateAccount.referralCode.toUpperCase() === pendingAffiliateInvite.referralCode.toUpperCase()
    ) {
      setAffiliateReferralError("Não é permitido indicar a própria conta");
      setFailedAffiliateInvite(pendingAffiliateInvite);
      setPendingAffiliateInvite(null);
      try {
        localStorage.removeItem(AFFILIATE_INVITE_STORAGE_KEY);
      } catch {
        // ignore
      }
      return;
    }
    registerAffiliateReferral(pendingAffiliateInvite.referralCode, pendingAffiliateInvite.pillar);
  }, [affiliateAccount, pendingAffiliateInvite, registerAffiliateReferral]);

  const filteredMerchants = filterByCategory(INITIAL_MERCHANTS, selectedCategory);

  return (
    <MaxSegContext.Provider
      value={{
        isDarkMode,
        theme,
        toggleTheme,
        setDarkMode,
        currentTab,
        setTab: setCurrentTab,
        userProfile,
        centralProfile,
        activeAlert,
        allAlerts,
        chatMessages,
        commissionBalance,
        merchants: INITIAL_MERCHANTS,
        filteredMerchants,
        patrols: INITIAL_PATROLS,
        badges: INITIAL_BADGES,
        affiliateLevels: INITIAL_AFFILIATE_LEVELS,
        selectedEmergencyType,
        setEmergencyType: setSelectedEmergencyType,
        selectedCategory,
        setCategory: setSelectedCategory,
        isSosPickerOpen,
        openSosPicker: () => setIsSosPickerOpen(true),
        closeSosPicker: () => setIsSosPickerOpen(false),
        isSosCancelOpen,
        openCancelSos: () => setIsSosCancelOpen(true),
        closeCancelSos: () => setIsSosCancelOpen(false),
        isProfileOpen,
        openProfile,
        closeProfile: () => setIsProfileOpen(false),
        isAiOpen,
        openAi: () => setIsAiOpen(true),
        closeAi: () => setIsAiOpen(false),
        isPixOpen,
        openPix: () => setIsPixOpen(true),
        closePix: () => setIsPixOpen(false),
        isQrOpen,
        openQr: () => setIsQrOpen(true),
        closeQr: () => setIsQrOpen(false),
        selectedCoupon,
        openCoupon: (m) => setSelectedCoupon(m),
        closeCoupon: () => setSelectedCoupon(null),
        isAdminOpen,
        openAdmin,
        closeAdmin: () => setIsAdminOpen(false),
        confirmSos,
        confirmCancelSos,
        updateAlertStatus,
        dispatchNeighborhood,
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
        sendAiMessage,
        withdrawPix,
        affiliateAccount,
        affiliateReferrals,
        affiliateCommissions,
        failedAffiliateInvite,
        affiliateError,
        affiliateReferralError,
        registerAffiliate,
        registerAffiliateReferral,
        shareAffiliateInvite,
        resetAffiliateRegistrationMode,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </MaxSegContext.Provider>
  );
};

export function useMaxSeg(): MaxSegContextValue {
  const ctx = useContext(MaxSegContext);
  if (!ctx) {
    throw new Error("useMaxSeg must be used within a MaxSegProvider");
  }
  return ctx;
}
