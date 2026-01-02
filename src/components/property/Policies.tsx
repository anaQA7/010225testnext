'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Shield, Clock, X, AlertCircle } from 'lucide-react';

interface PoliciesProps {
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    houseRules: string[];
    safetyInfo: string[];
  };
}

export function Policies({ policies }: PoliciesProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-semibold">Things to know</h2>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="check-in">
          <AccordionTrigger className="text-base font-semibold">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Check-in & Check-out
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Check-in:</span> After {policies.checkIn}
            </div>
            <div>
              <span className="font-medium">Check-out:</span> Before {policies.checkOut}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="house-rules">
          <AccordionTrigger className="text-base font-semibold">
            <div className="flex items-center gap-2">
              <X className="h-5 w-5" />
              House Rules
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm">
              {policies.houseRules.map((rule, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-muted-foreground mt-0.5">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="cancellation">
          <AccordionTrigger className="text-base font-semibold">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Cancellation Policy
            </div>
          </AccordionTrigger>
          <AccordionContent className="text-sm">
            <p>{policies.cancellation}</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="safety">
          <AccordionTrigger className="text-base font-semibold">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Safety & Property
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm">
              {policies.safetyInfo.map((info, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-muted-foreground mt-0.5">•</span>
                  <span>{info}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
