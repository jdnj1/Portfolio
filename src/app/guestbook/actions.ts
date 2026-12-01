"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { guestbook } from "@/db/schema";

const entrySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(40, "El nombre no puede superar los 40 caracteres."),
  message: z
    .string()
    .trim()
    .min(2, "El mensaje debe tener al menos 2 caracteres.")
    .max(280, "El mensaje no puede superar los 280 caracteres."),
});

export type GuestbookState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function addEntry(
  _previous: GuestbookState,
  formData: FormData,
): Promise<GuestbookState> {
  const parsed = entrySchema.safeParse({
    name: formData.get("name"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Datos inválidos.",
    };
  }

  try {
    await db.insert(guestbook).values(parsed.data);
  } catch {
    return {
      status: "error",
      message: "No se pudo guardar tu mensaje. Inténtalo de nuevo.",
    };
  }

  // `updateTag` (Next 16) invalida el tag al instante dentro de una
  // Server Action: el usuario ve su propia firma sin esperar (read-
  // your-own-writes). `revalidateTag` sin perfil está deprecado.
  updateTag("guestbook");

  return {
    status: "success",
    message: "¡Gracias por firmar! Tu mensaje ya está visible.",
  };
}
