"use client";

import { useId, useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  consentLabel: string;
  className?: string;
};

export function NewsletterForm({ consentLabel, className }: NewsletterFormProps) {
  const consentId = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmail("");
    setConsent(false);
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center gap-2">
        <Input
          type="email"
          required
          placeholder="Your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-label="Email address"
        />
        <Button type="submit" size="icon" aria-label="Subscribe">
          <Send className="size-4" />
        </Button>
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id={consentId}
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
        />
        <Label htmlFor={consentId} className="text-xs font-normal text-muted-foreground">
          {consentLabel}
        </Label>
      </div>
    </form>
  );
}
