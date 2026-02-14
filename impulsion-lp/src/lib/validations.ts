import { z } from "zod";

export const emailSchema = z.string().email("E-mail inválido");

export const phoneSchema = z
    .string()
    .min(10, "Telefone inválido")
    .max(15, "Telefone inválido")
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Formato: (99) 99999-9999");

export const nameSchema = z
    .string()
    .min(2, "Nome muito curto")
    .max(100, "Nome muito longo");

export const genericLeadSchema = z.object({
    name: nameSchema,
    email: emailSchema,
    phone: phoneSchema.optional(),
});

export type GenericLeadInput = z.infer<typeof genericLeadSchema>;
