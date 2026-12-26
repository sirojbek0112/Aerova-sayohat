export type ThemeMode = 'dark' | 'light';

export type Region = 'Europe' | 'Middle East' | 'Asia' | 'Americas' | 'Indian Ocean';

export type TravelClass = 'Economy' | 'Premium Economy' | 'Business' | 'First';

export type BookingKind = 'flight' | 'hotel' | 'package';

export type BookingStatus = 'Demo Request Pending' | 'Saved Draft' | 'Cancelled' | 'Reviewed (Demo)';

export type UserRole = 'traveler' | 'admin';

export interface Airport {
  code: string;
  city: string;
  country: string;
  name: string;
  lat: number;
  lng: number;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: Region;
  airportCode: string;
  coordinates: { lat: number; lng: number };
  tagline: string;
  description: string;
  imageUrl?: string;
  posterTheme:
    | 'paris'
    | 'london'
    | 'seoul'
    | 'bali'
    | 'rome'
    | 'barcelona'
    | 'newyork'
    | 'istanbul'
    | 'dubai'
    | 'tokyo'
    | 'maldives'
    | 'switzerland';
  bestSeason: string;
  currency: string;
  language: string;
  timeZone: string;
  avgDailyBudgetUSD: number;
  startingFlightUSD: number;
  attractions: { name: string; category: string; duration: string }[];
  recommendations: string[];
  climateSummary: string;
  featured: boolean;
}

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  destinationSlug: string;
  departureTime: string;
  arrivalTime: string;
  departureDate: string;
  durationMinutes: number;
  stops: number;
  stopCity?: string;
  aircraft: string;
  baggage: string;
  cabinBaggage: string;
  basePriceUSD: number;
  refundable: boolean;
  amenities: string[];
  classes: TravelClass[];
}

export interface RoomOption {
  id: string;
  name: string;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  pricePerNightUSD: number;
  breakfastIncluded: boolean;
  refundable: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  destinationSlug: string;
  city: string;
  country: string;
  neighborhood: string;
  stars: number;
  rating: number;
  reviewCount: number;
  pricePerNightUSD: number;
  imageUrl?: string;
  posterTheme: Destination['posterTheme'];
  description: string;
  amenities: string[];
  rooms: RoomOption[];
  checkIn: string;
  checkOut: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
}

export interface TourPackage {
  id: string;
  name: string;
  destinationSlug: string;
  city: string;
  country: string;
  durationDays: number;
  priceUSD: number;
  groupSize: string;
  season: string;
  style: 'Cultural' | 'Coastal' | 'Alpine' | 'Culinary' | 'City & Design';
  imageUrl?: string;
  posterTheme: Destination['posterTheme'];
  summary: string;
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
}

export interface BookingRecord {
  id: string;
  reference: string;
  kind: BookingKind;
  title: string;
  subtitle: string;
  destinationSlug: string;
  travelDate: string;
  returnDate?: string;
  guests: number;
  cabinOrRoom?: string;
  estimatedPriceUSD: number;
  status: BookingStatus;
  travelerName: string;
  travelerEmail: string;
  notes?: string;
  createdAt: string;
}

export interface TripActivity {
  id: string;
  day: number;
  time: string;
  title: string;
  category: 'Flight' | 'Hotel' | 'Dining' | 'Experience' | 'Transit';
  estimatedCostUSD: number;
  notes?: string;
}

export interface TripPlan {
  id: string;
  title: string;
  destinationSlug: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budgetUSD: number;
  activities: TripActivity[];
  updatedAt: string;
}

export interface VisaRequirement {
  destinationSlug: string;
  country: string;
  visaPolicy: 'Visa-Free' | 'e-Visa Available' | 'Visa on Arrival' | 'Embassy Visa Required';
  maxStayDays: number;
  processingTime: string;
  validityNote: string;
  estimatedFeeUSD: number;
  documents: string[];
  advisory: string;
}

export interface TravelDocument {
  id: string;
  type: 'Passport' | 'Visa' | 'Insurance' | 'Vaccination' | 'Other';
  label: string;
  holderName: string;
  documentNumberMasked: string;
  expiryDate: string;
  issuingCountry: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  homeAirport: string;
  preferredCurrency: 'USD' | 'EUR' | 'GBP' | 'AED';
  preferredClass: TravelClass;
  joinedDate: string;
  phone?: string;
}

export interface WishlistItem {
  id: string;
  kind: 'destination' | 'hotel' | 'flight' | 'package';
  refId: string;
  title: string;
  subtitle: string;
  route: string;
  priceHintUSD?: number;
  posterTheme: Destination['posterTheme'];
  imageUrl?: string;
  savedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  active: boolean;
  updatedAt: string;
}

export interface FAQItem {
  id: string;
  category: 'Bookings' | 'Flights' | 'Hotels & Tours' | 'Visas' | 'Account & Demo Mode';
  question: string;
  answer: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  tone: 'info' | 'success' | 'warning';
}
