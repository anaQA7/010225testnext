'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Review } from '@/types/property';

interface ReviewsCarouselProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

export function ReviewsCarousel({ reviews, rating, reviewCount }: ReviewsCarouselProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Star className="h-6 w-6 fill-primary text-primary" />
        <h2 className="text-2xl font-display font-semibold">
          {rating} · {reviewCount} reviews
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <Card key={review.id} className="p-6 space-y-4 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={review.author.avatar} alt={review.author.name} />
                <AvatarFallback>{review.author.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{review.author.name}</div>
                <div className="text-sm text-muted-foreground">{review.date}</div>
              </div>
            </div>

            <div className="flex gap-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>

            <p className="text-sm leading-relaxed">{review.comment}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
