"use client";

import { useActionState } from "react";
import { Loader2, Send } from "lucide-react";
import { addEntry, type GuestbookState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialState: GuestbookState = { status: "idle" };

export function GuestbookForm() {
  const [state, formAction, pending] = useActionState(addEntry, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nombre</Label>
        <Input
          id="name"
          name="name"
          placeholder="Tu nombre"
          required
          minLength={2}
          maxLength={40}
          autoComplete="name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Mensaje</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Déjame un mensaje, un hola o un meme de terminal…"
          required
          minLength={2}
          maxLength={280}
          rows={3}
        />
        <p className="text-xs text-muted-foreground">Máximo 280 caracteres.</p>
      </div>

      {state.status !== "idle" && state.message ? (
        <p
          role="status"
          className={cn(
            "text-sm",
            state.status === "error" ? "text-destructive" : "text-emerald-400",
          )}
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <Send className="size-4" />
            Firmar guestbook
          </>
        )}
      </Button>
    </form>
  );
}
