'use client';

import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format, differenceInDays } from 'date-fns';
import { DateRange } from 'react-day-picker';

interface BookingCardProps {
  pricePerNight: number;
  cleaningFee: number;
  serviceFee: number;
  minNights: number;
  unavailableDates?: Date[];
}

export function BookingCard({
  pricePerNight,
  cleaningFee,
  serviceFee,
  minNights,
  unavailableDates = [],
}: BookingCardProps) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guestCount, setGuestCount] = useState({
    adults: 2,
    children: 0,
    infants: 0,
    pets: 0,
  });
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const nights =
    dateRange?.from && dateRange?.to
      ? differenceInDays(dateRange.to, dateRange.from)
      : 0;

  const subtotal = nights * pricePerNight;
  const total = subtotal + cleaningFee + serviceFee;

  const totalGuests = guestCount.adults + guestCount.children;

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updateGuestCount = (type: keyof typeof guestCount, increment: boolean) => {
    setGuestCount((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + (increment ? 1 : -1)),
    }));
  };

  return (
    <>
      {/* Desktop Sticky Card */}
      <Card className="hidden lg:block p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sticky top-24">
        <div className="space-y-4">
          {/* Price Header */}
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-data font-semibold">${pricePerNight}</span>
            <span className="text-muted-foreground">night</span>
          </div>

          {/* Date Range Picker */}
          <div className="border rounded-lg overflow-hidden">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between border-b rounded-none h-14"
                >
                  <div className="flex flex-col items-start">
                    <span className="text-xs font-semibold">CHECK-IN</span>
                    <span className="text-sm">
                      {dateRange?.from ? format(dateRange.from, 'MMM dd, yyyy') : 'Add date'}
                    </span>
                  </div>
                  <CalendarIcon className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                  disabled={unavailableDates}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between rounded-none h-14"
                >
                  <div className="flex flex-col items-start">
                    <span className="text-xs font-semibold">CHECKOUT</span>
                    <span className="text-sm">
                      {dateRange?.to ? format(dateRange.to, 'MMM dd, yyyy') : 'Add date'}
                    </span>
                  </div>
                  <CalendarIcon className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                  disabled={unavailableDates}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Guest Picker */}
          <div className="relative">
            <Button
              variant="outline"
              className="w-full justify-between h-14"
              onClick={() => setShowGuestPicker(!showGuestPicker)}
            >
              <div className="flex flex-col items-start">
                <span className="text-xs font-semibold">GUESTS</span>
                <span className="text-sm">
                  {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
                </span>
              </div>
              <Users className="h-4 w-4" />
            </Button>

            {showGuestPicker && (
              <Card className="absolute top-full mt-2 w-full p-4 space-y-4 z-10 shadow-lg">
                {[
                  { key: 'adults', label: 'Adults', sublabel: 'Age 13+' },
                  { key: 'children', label: 'Children', sublabel: 'Age 2-12' },
                  { key: 'infants', label: 'Infants', sublabel: 'Under 2' },
                  { key: 'pets', label: 'Pets', sublabel: '' },
                ].map(({ key, label, sublabel }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{label}</div>
                      {sublabel && <div className="text-sm text-muted-foreground">{sublabel}</div>}
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() =>
                          updateGuestCount(key as keyof typeof guestCount, false)
                        }
                        disabled={guestCount[key as keyof typeof guestCount] === 0}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">
                        {guestCount[key as keyof typeof guestCount]}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => updateGuestCount(key as keyof typeof guestCount, true)}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setShowGuestPicker(false)}
                >
                  Close
                </Button>
              </Card>
            )}
          </div>

          {/* Reserve Button */}
          <Button className="w-full h-12 bg-primary hover:bg-primary/90" size="lg">
            Reserve
          </Button>

          {nights > 0 && (
            <>
              <div className="text-center text-sm text-muted-foreground">
                You won't be charged yet
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="underline">
                    ${pricePerNight} × {nights} nights
                  </span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="underline">Cleaning fee</span>
                  <span>${cleaningFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="underline">Service fee</span>
                  <span>${serviceFee}</span>
                </div>
                <div className="flex justify-between font-semibold pt-3 border-t">
                  <span>Total</span>
                  <span className="font-data">${total}</span>
                </div>
              </div>
            </>
          )}

          {nights < minNights && nights > 0 && (
            <div className="text-sm text-destructive">
              Minimum stay: {minNights} nights
            </div>
          )}
        </div>
      </Card>

      {/* Mobile Bottom Bar */}
      {isSticky && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-4 z-40 shadow-[0_-4px_16px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-data font-semibold">${pricePerNight}</span>
                <span className="text-sm text-muted-foreground">night</span>
              </div>
              {nights > 0 && (
                <div className="text-sm text-muted-foreground">
                  ${total} total
                </div>
              )}
            </div>
            <Button className="bg-primary hover:bg-primary/90">Reserve</Button>
          </div>
        </div>
      )}
    </>
  );
}
