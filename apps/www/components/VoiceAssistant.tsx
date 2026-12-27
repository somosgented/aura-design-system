"use client";

import { Mic, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export function VoiceAssistant() {
  return (
    <Card className="w-full">
      <div className="p-1 pl-2 flex items-center gap-1">
        <div className="text-accent-9">
          <Sparkles className="icon" />
        </div>
        <Input placeholder="Make me a fit..." />
        <Button>
          <Mic className="icon" />
        </Button>
      </div>
    </Card>
  );
}
