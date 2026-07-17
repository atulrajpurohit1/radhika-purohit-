"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingActionButton() {
  return (
    <Button
      size="icon"
      aria-label="Open chat"
      className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-brand-purple text-white shadow-lg hover:bg-brand-purple-dark"
    >
      <MessageCircle className="size-6" />
    </Button>
  );
}
