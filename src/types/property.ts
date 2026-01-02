export interface Property {
  id: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  images: string[];
  pricePerNight: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  host: Host;
  description: string;
  amenities: Amenity[];
  reviews: Review[];
  coordinates: {
    lat: number;
    lng: number;
  };
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    houseRules: string[];
    safetyInfo: string[];
  };
  cleaningFee: number;
  serviceFee: number;
  minNights: number;
  unavailableDates: Date[];
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  joinedDate: string;
  isVerified: boolean;
  bio: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  isPremium?: boolean;
}

export interface Review {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  rating: number;
  date: string;
  comment: string;
}

export interface BookingDetails {
  checkIn: Date | null;
  checkOut: Date | null;
  guests: {
    adults: number;
    children: number;
    infants: number;
    pets: number;
  };
}
