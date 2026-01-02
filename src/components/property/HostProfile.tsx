'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, MessageCircle } from 'lucide-react';
import { Host } from '@/types/property';

interface HostProfileProps {
  host: Host;
}

export function HostProfile({ host }: HostProfileProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 p-6 border rounded-lg">
      <Avatar className="h-16 w-16 border-2 border-background shadow-md">
        <AvatarImage src={host.avatar} alt={host.name} />
        <AvatarFallback>{host.name[0]}</AvatarFallback>
      </Avatar>

      <div className="flex-1 space-y-3">
        <div>
          <h3 className="text-xl font-display font-semibold">Hosted by {host.name}</h3>
          <p className="text-sm text-muted-foreground">Joined in {host.joinedDate}</p>
        </div>

        {host.isVerified && (
          <Badge variant="secondary" className="gap-1">
            <Shield className="h-3 w-3 text-secondary" />
            Verified Host
          </Badge>
        )}

        <p className="text-sm leading-relaxed">{host.bio}</p>

        <Button variant="outline" className="gap-2">
          <MessageCircle className="h-4 w-4" />
          Contact Host
        </Button>
      </div>
    </div>
  );
}
