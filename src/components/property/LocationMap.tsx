'use client';

import { MapPin } from 'lucide-react';

interface LocationMapProps {
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export function LocationMap({ location, coordinates }: LocationMapProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-semibold">Where you'll be</h2>
      
      <div className="relative w-full h-[400px] rounded-lg overflow-hidden bg-muted">
        {/* Embedded Map - Using a placeholder with coordinate info */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary/10 to-primary/10">
          <div className="text-center space-y-2">
            <MapPin className="h-12 w-12 text-primary mx-auto" />
            <div className="font-display font-semibold text-lg">{location}</div>
            <div className="text-sm text-muted-foreground">
              {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
            </div>
          </div>
        </div>
        
        {/* In a real app, you would integrate Google Maps or similar */}
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${coordinates.lat},${coordinates.lng}&zoom=12`}
          className="opacity-0"
        />
      </div>

      <p className="text-sm text-muted-foreground">
        Exact location provided after booking
      </p>
    </div>
  );
}
