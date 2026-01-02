'use client';

import { Star, MapPin, Users, Bed, Bath, Home, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface PropertyHeaderProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
}

export function PropertyHeader({
  title,
  location,
  rating,
  reviewCount,
  guests,
  bedrooms,
  beds,
  bathrooms,
}: PropertyHeaderProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title,
        text: `Check out this amazing property: ${title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <h1 className="text-4xl font-display font-semibold text-foreground leading-tight">
        {title}
      </h1>

      {/* Stats Row */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="font-semibold">{rating}</span>
          <span className="text-muted-foreground">({reviewCount} reviews)</span>
        </div>

        <span className="text-muted-foreground">•</span>

        {/* Location */}
        <div className="flex items-center gap-1">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium underline">{location}</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground py-4 border-y">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <span>{guests} guests</span>
        </div>
        <div className="flex items-center gap-2">
          <Home className="h-5 w-5" />
          <span>{bedrooms} bedrooms</span>
        </div>
        <div className="flex items-center gap-2">
          <Bed className="h-5 w-5" />
          <span>{beds} beds</span>
        </div>
        <div className="flex items-center gap-2">
          <Bath className="h-5 w-5" />
          <span>{bathrooms} baths</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => setIsSaved(!isSaved)}
        >
          <Heart
            className={`h-4 w-4 transition-all ${
              isSaved ? 'fill-primary text-primary scale-110' : ''
            }`}
          />
          {isSaved ? 'Saved' : 'Save'}
        </Button>
        <Button variant="outline" size="sm" className="gap-2" onClick={handleShare}>
          <Share2 className="h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  );
}
