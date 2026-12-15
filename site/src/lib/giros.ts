/** Giros con demo en /demo/[giro]. */
export const GIROS = {
  barberia: { plural: "barberías", nombre: "Barbería", promesa: "Tus clientes apartan su lugar solos y les llega su recordatorio por WhatsApp." },
  unas: { plural: "salones de uñas", nombre: "Estudio de uñas", promesa: "Agenda de citas con anticipo por link de pago y corte del día." },
  gym: { plural: "gimnasios", nombre: "Gimnasio", promesa: "Ves quién debe su mensualidad, le cobras con un link y le avisas por WhatsApp." },
  taller: { plural: "talleres mecánicos", nombre: "Taller", promesa: "Órdenes de servicio con el avance de cada carro y aviso al cliente por WhatsApp." },
} as const;

export type Giro = keyof typeof GIROS;
