import { mockProperty } from '@/data/mockProperty';
import { ImageGallery } from '@/components/property/ImageGallery';
import { PropertyHeader } from '@/components/property/PropertyHeader';
import { BookingCard } from '@/components/property/BookingCard';
import { HostProfile } from '@/components/property/HostProfile';
import { PropertyDescription } from '@/components/property/PropertyDescription';
import { AmenitiesGrid } from '@/components/property/AmenitiesGrid';
import { ReviewsCarousel } from '@/components/property/ReviewsCarousel';
import { LocationMap } from '@/components/property/LocationMap';
import { Policies } from '@/components/property/Policies';

export default function Page() {
  return (
    <main className="min-h-screen bg-grain">
      {/* Hero Gallery */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8">
        <ImageGallery images={mockProperty.images} title={mockProperty.title} />
      </div>

      {/* Main Content Grid */}
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Header */}
            <PropertyHeader
              title={mockProperty.title}
              location={mockProperty.location}
              rating={mockProperty.rating}
              reviewCount={mockProperty.reviewCount}
              guests={mockProperty.guests}
              bedrooms={mockProperty.bedrooms}
              beds={mockProperty.beds}
              bathrooms={mockProperty.bathrooms}
            />

            {/* Divider */}
            <div className="border-t" />

            {/* Host Profile */}
            <HostProfile host={mockProperty.host} />

            {/* Divider */}
            <div className="border-t" />

            {/* Description */}
            <PropertyDescription description={mockProperty.description} />

            {/* Divider */}
            <div className="border-t" />

            {/* Amenities */}
            <AmenitiesGrid amenities={mockProperty.amenities} />

            {/* Divider */}
            <div className="border-t" />

            {/* Reviews */}
            <ReviewsCarousel
              reviews={mockProperty.reviews}
              rating={mockProperty.rating}
              reviewCount={mockProperty.reviewCount}
            />

            {/* Divider */}
            <div className="border-t" />

            {/* Location */}
            <LocationMap
              location={mockProperty.location}
              coordinates={mockProperty.coordinates}
            />

            {/* Divider */}
            <div className="border-t" />

            {/* Policies */}
            <Policies policies={mockProperty.policies} />
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <BookingCard
              pricePerNight={mockProperty.pricePerNight}
              cleaningFee={mockProperty.cleaningFee}
              serviceFee={mockProperty.serviceFee}
              minNights={mockProperty.minNights}
              unavailableDates={mockProperty.unavailableDates}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
