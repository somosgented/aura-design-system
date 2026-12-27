"use client";

import { MapPin, CalendarIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function EventInvite() {
  return (
    <Card className="h-full" data-block="event-invite">
      <div className="h-full p-2 flex flex-col justify-between shadow-sm">
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <Badge status="info" className="mb-1">
                Invite
              </Badge>
              <h3 className="h3  font-medium text-gray-12">Echo Bridge</h3>
              <p className="text-gray-11 text-sm">Album Listening Party</p>
            </div>
            <Avatar size="lg">
              <AvatarImage src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128&h=128&fit=crop&crop=faces" />
              <AvatarFallback>OD</AvatarFallback>
            </Avatar>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-11 tracking-wider font-semibold">
                Where
              </span>
              <div className="flex items-center gap-0.5 text-sm text-gray-12 font-medium">
                <MapPin className="icon" />
                <span>The Loft, NYC</span>
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-11 tracking-wider font-semibold">
                When
              </span>
              <div className="flex items-center gap-0.5 text-sm text-gray-12 font-medium">
                <CalendarIcon className="icon" />
                <span>Oct 24, 8 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-0.5 mt-2">
          <span className="text-xs text-gray-11 tracking-wider font-semibold">
            Registration
          </span>
          <div className="bg-gray-3 p-0.5 border border-gray-6 flex">
            <Button variant="menu">Going</Button>
            <Button variant="menu">Maybe</Button>
            <Button variant="menu">No</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
