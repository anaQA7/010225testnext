'use client';

import {
  Wifi,
  ChefHat,
  Car,
  Wind,
  Tv,
  Utensils,
  Flame,
  Bath,
  Waves,
  Droplet,
  Mountain,
  WashingMachine,
} from 'lucide-react';
import { Amenity } from '@/types/property';
import { Badge } from '@/components/ui/badge';

interface AmenitiesGridProps {
  amenities: Amenity[];
}

const iconMap: Record<string, React.ReactNode> = {
  Wifi: <Wifi className="h-6 w-6" />,
  ChefHat: <ChefHat className="h-6 w-6" />,
  Car: <Car className="h-6 w-6" />,
  Wind: <Wind className="h-6 w-6" />,
  Tv: <Tv className="h-6 w-6" />,
  Utensils: <Utensils className="h-6 w-6" />,
  Flame: <Flame className="h-6 w-6" />,
  Bath: <Bath className="h-6 w-6" />,
  Waves: <Waves className="h-6 w-6" />,
  Droplet: <Droplet className="h-6 w-6" />,
  Mountain: <Mountain className="h-6 w-6" />,
  WashingMachine: <WashingMachine className="h-6 w-6" />,
};

export function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  const premiumAmenities = amenities.filter((a) => a.isPremium);
  const regularAmenities = amenities.filter((a) => !a.isPremium);

  return (
    <div className="space-y-8">
      {/* Premium Amenities */}
      {premiumAmenities.length > 0 && (
        <div>
          <h3 className="text-lg font-display font-semibold mb-4">Featured Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {premiumAmenities.map((amenity) => (
              <div
                key={amenity.id}
                className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20"
              >
                <div className="text-primary mt-0.5">{iconMap[amenity.icon]}</div>
                <div className="flex-1">
                  <div className="font-medium">{amenity.name}</div>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    Premium
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Amenities */}
      <div>
        <h3 className="text-lg font-display font-semibold mb-4">Standard Amenities</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {regularAmenities.map((amenity) => (
            <div key={amenity.id} className="flex items-center gap-3">
              <div className="text-muted-foreground">{iconMap[amenity.icon]}</div>
              <span className="text-sm">{amenity.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
