import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Language, TRANSLATIONS, Translations } from '../i18n/translations';
import {
  Announcement,
  BookingRecord,
  Destination,
  Hotel,
  NotificationItem,
  ThemeMode,
  ToastMessage,
  TourPackage,
  TravelDocument,
  TripPlan,
  UserProfile,
  UserRole,
  WishlistItem,
} from '../types';
import {
  DESTINATIONS,
  HOTELS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_BOOKINGS,
  INITIAL_DOCUMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRIPS,
  INITIAL_USERS,
  TOUR_PACKAGES,
} from '../data/seedData';

const STORAGE_KEY = 'aerova_state_v1';

interface PersistedState {
  theme: ThemeMode;
  language: Language;
  currentUser: UserProfile | null;
  users: UserProfile[];
  destinations: Destination[];
  hotels: Hotel[];
  packages: TourPackage[];
  bookings: BookingRecord[];
  wishlist: WishlistItem[];
  trips: TripPlan[];
  documents: TravelDocument[];
  notifications: NotificationItem[];
  announcements: Announcement[];
}

const DEFAULT_WISHLIST: WishlistItem[] = [
  {
    id: 'wsh-1',
    kind: 'destination',
    refId: 'dest-maldives',
    title: 'Maldives',
    subtitle: 'Indian Ocean · Dec – Apr',
    route: '/destinations/maldives',
    priceHintUSD: 940,
    posterTheme: 'maldives',
    imageUrl: DESTINATIONS.find((d) => d.slug === 'maldives')?.imageUrl,
    savedAt: '2026-04-02',
  },
  {
    id: 'wsh-2',
    kind: 'destination',
    refId: 'dest-switzerland',
    title: 'Switzerland',
    subtitle: 'Europe · Jun – Sep',
    route: '/destinations/switzerland',
    priceHintUSD: 610,
    posterTheme: 'switzerland',
    imageUrl: DESTINATIONS.find((d) => d.slug === 'switzerland')?.imageUrl,
    savedAt: '2026-04-04',
  },
];

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        language:
          parsed.language === 'uz' || parsed.language === 'de' || parsed.language === 'en'
            ? parsed.language
            : 'uz',
        currentUser: parsed.currentUser ?? null,
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : INITIAL_USERS,
        destinations:
          Array.isArray(parsed.destinations) && parsed.destinations.length
            ? parsed.destinations
            : DESTINATIONS,
        hotels: Array.isArray(parsed.hotels) && parsed.hotels.length ? parsed.hotels : HOTELS,
        packages:
          Array.isArray(parsed.packages) && parsed.packages.length
            ? parsed.packages
            : TOUR_PACKAGES,
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : INITIAL_BOOKINGS,
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : DEFAULT_WISHLIST,
        trips: Array.isArray(parsed.trips) ? parsed.trips : INITIAL_TRIPS,
        documents: Array.isArray(parsed.documents) ? parsed.documents : INITIAL_DOCUMENTS,
        notifications: Array.isArray(parsed.notifications)
          ? parsed.notifications
          : INITIAL_NOTIFICATIONS,
        announcements: Array.isArray(parsed.announcements)
          ? parsed.announcements
          : INITIAL_ANNOUNCEMENTS,
      };
    }
  } catch {
    // Fallback to clean defaults if storage is unavailable
  }

  return {
    theme: 'dark',
    language: 'uz',
    currentUser: null,
    users: INITIAL_USERS,
    destinations: DESTINATIONS,
    hotels: HOTELS,
    packages: TOUR_PACKAGES,
    bookings: INITIAL_BOOKINGS,
    wishlist: DEFAULT_WISHLIST,
    trips: INITIAL_TRIPS,
    documents: INITIAL_DOCUMENTS,
    notifications: INITIAL_NOTIFICATIONS,
    announcements: INITIAL_ANNOUNCEMENTS,
  };
}

interface AerovaContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  currentUser: UserProfile | null;
  users: UserProfile[];
  destinations: Destination[];
  hotels: Hotel[];
  packages: TourPackage[];
  bookings: BookingRecord[];
  wishlist: WishlistItem[];
  trips: TripPlan[];
  documents: TravelDocument[];
  notifications: NotificationItem[];
  announcements: Announcement[];
  toasts: ToastMessage[];
  pushToast: (title: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  loginDemo: (email: string, role?: UserRole) => UserProfile;
  registerDemo: (name: string, email: string, homeAirport: string) => UserProfile;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleWishlist: (item: Omit<WishlistItem, 'id' | 'savedAt'>) => void;
  isWishlisted: (refId: string) => boolean;
  addBooking: (booking: Omit<BookingRecord, 'id' | 'reference' | 'createdAt'>) => BookingRecord;
  updateBookingStatus: (id: string, status: BookingRecord['status']) => void;
  saveTrip: (trip: TripPlan) => void;
  deleteTrip: (id: string) => void;
  addDocument: (doc: Omit<TravelDocument, 'id'>) => void;
  deleteDocument: (id: string) => void;
  markAllNotificationsRead: () => void;
  addDestination: (dest: Destination) => void;
  deleteDestination: (id: string) => void;
  addHotel: (hotel: Hotel) => void;
  deleteHotel: (id: string) => void;
  addPackage: (pkg: TourPackage) => void;
  deletePackage: (id: string) => void;
  updateUserRole: (id: string, role: UserRole) => void;
  toggleAnnouncement: (id: string) => void;
  addAnnouncement: (title: string, body: string) => void;
  resetDemoData: () => void;
}

const AerovaContext = createContext<AerovaContextValue | undefined>(undefined);

export function AerovaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const pushToast = useCallback((title: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setState((prev) => ({ ...prev, theme: mode }));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({ ...prev, language: lang }));
  }, []);

  const loginDemo = useCallback(
    (email: string, forcedRole?: UserRole): UserProfile => {
      const normalized = email.trim().toLowerCase();
      const existing = state.users.find((u) => u.email.toLowerCase() === normalized);
      const user: UserProfile = existing
        ? { ...existing, role: forcedRole ?? existing.role }
        : {
            id: `usr-${Date.now()}`,
            name: normalized.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            email: normalized,
            role: forcedRole ?? 'traveler',
            homeAirport: 'JFK',
            preferredCurrency: 'USD',
            preferredClass: 'Economy',
            joinedDate: new Date().toISOString().slice(0, 10),
          };
      setState((prev) => ({
        ...prev,
        currentUser: user,
        users: prev.users.some((u) => u.id === user.id) ? prev.users : [user, ...prev.users],
      }));
      pushToast(`Signed in as ${user.name} (demo session)`, 'success');
      return user;
    },
    [state.users, pushToast]
  );

  const registerDemo = useCallback(
    (name: string, email: string, homeAirport: string): UserProfile => {
      const user: UserProfile = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: 'traveler',
        homeAirport: homeAirport || 'JFK',
        preferredCurrency: 'USD',
        preferredClass: 'Economy',
        joinedDate: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        currentUser: user,
        users: [user, ...prev.users],
      }));
      pushToast(`Welcome to AEROVA, ${user.name} (demo account)`, 'success');
      return user;
    },
    [pushToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUser: null }));
    pushToast('Signed out of demo session', 'info');
  }, [pushToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => {
        if (!prev.currentUser) return prev;
        const updated = { ...prev.currentUser, ...patch };
        return {
          ...prev,
          currentUser: updated,
          users: prev.users.map((u) => (u.id === updated.id ? updated : u)),
        };
      });
      pushToast('Profile preferences saved', 'success');
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (refId: string) => state.wishlist.some((item) => item.refId === refId),
    [state.wishlist]
  );

  const toggleWishlist = useCallback(
    (item: Omit<WishlistItem, 'id' | 'savedAt'>) => {
      setState((prev) => {
        const exists = prev.wishlist.some((w) => w.refId === item.refId);
        if (exists) {
          pushToast(`Removed ${item.title} from Wishlist`, 'info');
          return { ...prev, wishlist: prev.wishlist.filter((w) => w.refId !== item.refId) };
        }
        pushToast(`Saved ${item.title} to Wishlist`, 'success');
        const next: WishlistItem = {
          ...item,
          id: `wsh-${Date.now()}`,
          savedAt: new Date().toISOString().slice(0, 10),
        };
        return { ...prev, wishlist: [next, ...prev.wishlist] };
      });
    },
    [pushToast]
  );

  const addBooking = useCallback(
    (input: Omit<BookingRecord, 'id' | 'reference' | 'createdAt'>): BookingRecord => {
      const code = Math.floor(1000 + Math.random() * 9000);
      const record: BookingRecord = {
        ...input,
        id: `bkg-${Date.now()}`,
        reference: `ARV-DEMO-${code}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        bookings: [record, ...prev.bookings],
        notifications: [
          {
            id: `not-${Date.now()}`,
            title: `Demo request saved (${record.reference})`,
            message: `${record.title} is saved locally. No payment was processed.`,
            date: 'Just now',
            read: false,
          },
          ...prev.notifications,
        ],
      }));
      pushToast(`Demo request ${record.reference} saved`, 'success');
      return record;
    },
    [pushToast]
  );

  const updateBookingStatus = useCallback(
    (id: string, status: BookingRecord['status']) => {
      setState((prev) => ({
        ...prev,
        bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
      }));
      pushToast(`Request marked as ${status}`, 'info');
    },
    [pushToast]
  );

  const saveTrip = useCallback(
    (trip: TripPlan) => {
      setState((prev) => {
        const exists = prev.trips.some((t) => t.id === trip.id);
        return {
          ...prev,
          trips: exists
            ? prev.trips.map((t) => (t.id === trip.id ? trip : t))
            : [trip, ...prev.trips],
        };
      });
      pushToast(`Saved itinerary: ${trip.title}`, 'success');
    },
    [pushToast]
  );

  const deleteTrip = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, trips: prev.trips.filter((t) => t.id !== id) }));
      pushToast('Trip plan deleted', 'info');
    },
    [pushToast]
  );

  const addDocument = useCallback(
    (doc: Omit<TravelDocument, 'id'>) => {
      setState((prev) => ({
        ...prev,
        documents: [{ ...doc, id: `doc-${Date.now()}` }, ...prev.documents],
      }));
      pushToast('Travel document reference saved locally', 'success');
    },
    [pushToast]
  );

  const deleteDocument = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, documents: prev.documents.filter((d) => d.id !== id) }));
      pushToast('Document removed', 'info');
    },
    [pushToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    pushToast('All notifications marked read', 'info');
  }, [pushToast]);

  const addDestination = useCallback(
    (dest: Destination) => {
      setState((prev) => ({ ...prev, destinations: [dest, ...prev.destinations] }));
      pushToast(`Added destination: ${dest.name}`, 'success');
    },
    [pushToast]
  );

  const deleteDestination = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, destinations: prev.destinations.filter((d) => d.id !== id) }));
      pushToast('Destination removed from catalog', 'info');
    },
    [pushToast]
  );

  const addHotel = useCallback(
    (hotel: Hotel) => {
      setState((prev) => ({ ...prev, hotels: [hotel, ...prev.hotels] }));
      pushToast(`Added hotel: ${hotel.name}`, 'success');
    },
    [pushToast]
  );

  const deleteHotel = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, hotels: prev.hotels.filter((h) => h.id !== id) }));
      pushToast('Hotel removed from catalog', 'info');
    },
    [pushToast]
  );

  const addPackage = useCallback(
    (pkg: TourPackage) => {
      setState((prev) => ({ ...prev, packages: [pkg, ...prev.packages] }));
      pushToast(`Added package: ${pkg.name}`, 'success');
    },
    [pushToast]
  );

  const deletePackage = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, packages: prev.packages.filter((p) => p.id !== id) }));
      pushToast('Tour package removed', 'info');
    },
    [pushToast]
  );

  const updateUserRole = useCallback(
    (id: string, role: UserRole) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === id ? { ...u, role } : u)),
        currentUser:
          prev.currentUser && prev.currentUser.id === id
            ? { ...prev.currentUser, role }
            : prev.currentUser,
      }));
      pushToast(`Updated user role to ${role}`, 'success');
    },
    [pushToast]
  );

  const toggleAnnouncement = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      ),
    }));
  }, []);

  const addAnnouncement = useCallback(
    (title: string, body: string) => {
      setState((prev) => ({
        ...prev,
        announcements: [
          {
            id: `ann-${Date.now()}`,
            title,
            body,
            active: true,
            updatedAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.announcements,
        ],
      }));
      pushToast('Announcement published (demo)', 'success');
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      theme: state.theme,
      language: state.language,
      currentUser: null,
      users: INITIAL_USERS,
      destinations: DESTINATIONS,
      hotels: HOTELS,
      packages: TOUR_PACKAGES,
      bookings: INITIAL_BOOKINGS,
      wishlist: DEFAULT_WISHLIST,
      trips: INITIAL_TRIPS,
      documents: INITIAL_DOCUMENTS,
      notifications: INITIAL_NOTIFICATIONS,
      announcements: INITIAL_ANNOUNCEMENTS,
    });
    pushToast('Demo dataset restored to defaults', 'info');
  }, [state.theme, state.language, pushToast]);

  const value = useMemo<AerovaContextValue>(
    () => ({
      theme: state.theme,
      toggleTheme,
      setTheme,
      language: state.language,
      setLanguage,
      t: TRANSLATIONS[state.language],
      currentUser: state.currentUser,
      users: state.users,
      destinations: state.destinations,
      hotels: state.hotels,
      packages: state.packages,
      bookings: state.bookings,
      wishlist: state.wishlist,
      trips: state.trips,
      documents: state.documents,
      notifications: state.notifications,
      announcements: state.announcements,
      toasts,
      pushToast,
      dismissToast,
      loginDemo,
      registerDemo,
      logout,
      updateProfile,
      toggleWishlist,
      isWishlisted,
      addBooking,
      updateBookingStatus,
      saveTrip,
      deleteTrip,
      addDocument,
      deleteDocument,
      markAllNotificationsRead,
      addDestination,
      deleteDestination,
      addHotel,
      deleteHotel,
      addPackage,
      deletePackage,
      updateUserRole,
      toggleAnnouncement,
      addAnnouncement,
      resetDemoData,
    }),
    [
      state,
      toasts,
      toggleTheme,
      setTheme,
      setLanguage,
      pushToast,
      dismissToast,
      loginDemo,
      registerDemo,
      logout,
      updateProfile,
      toggleWishlist,
      isWishlisted,
      addBooking,
      updateBookingStatus,
      saveTrip,
      deleteTrip,
      addDocument,
      deleteDocument,
      markAllNotificationsRead,
      addDestination,
      deleteDestination,
      addHotel,
      deleteHotel,
      addPackage,
      deletePackage,
      updateUserRole,
      toggleAnnouncement,
      addAnnouncement,
      resetDemoData,
    ]
  );

  return <AerovaContext.Provider value={value}>{children}</AerovaContext.Provider>;
}

export function useAerova(): AerovaContextValue {
  const ctx = useContext(AerovaContext);
  if (!ctx) throw new Error('useAerova must be used inside AerovaProvider');
  return ctx;
}
