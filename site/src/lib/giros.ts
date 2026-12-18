/** Giros con demo en /demo/[giro]. */
export const GIROS = {
  barberia: { plural: "barberías", nombre: "Barbería", promesa: "Tus clientes apartan su lugar solos y les llega su recordatorio por WhatsApp." },
  unas: { plural: "salones de uñas", nombre: "Estudio de uñas", promesa: "Agenda de citas con anticipo por link de pago y corte del día." },
  gym: { plural: "gimnasios", nombre: "Gimnasio", promesa: "Ves quién debe su mensualidad, le cobras con un link y le avisas por WhatsApp." },
  taller: { plural: "talleres mecánicos", nombre: "Taller", promesa: "Órdenes de servicio con el avance de cada carro y aviso al cliente por WhatsApp." },
  optica: { plural: "ópticas", nombre: "Óptica", promesa: "Pedidos de lentes con su avance, aviso al cliente cuando están listos y recordatorio de su examen anual." },
  ropa: { plural: "tiendas de ropa", nombre: "Tienda", promesa: "Caja, inventario por talla y apartados con abonos, con aviso al cliente por WhatsApp." },
  perfumeria: { plural: "perfumerías", nombre: "Perfumería", promesa: "Caja e inventario que te avisa qué se está acabando, con apartados y aviso por WhatsApp." },
  joyeria: { plural: "joyerías", nombre: "Joyería", promesa: "Inventario por pieza y apartados con abonos: ves cuánto debe cada cliente y le avisas por WhatsApp." },
  tienda: { plural: "tiendas", nombre: "Tienda", promesa: "Caja e inventario que te avisa qué se está acabando, con apartados y pedidos por WhatsApp." },
  cerrajeria: { plural: "cerrajerías", nombre: "Cerrajería", promesa: "Aperturas de carros y motos, cambios de combinación y duplicados: cada servicio con su avance, aviso al cliente por WhatsApp y lo cobrado del día." },
  estetica: { plural: "estéticas", nombre: "Estética", promesa: "Tus clientas apartan su cita solas y les llega su recordatorio por WhatsApp." },
  taqueria: { plural: "taquerías", nombre: "Taquería", promesa: "Pedidos para llevar y a domicilio con su avance, aviso al cliente por WhatsApp y lo vendido del día." },
  pizzeria: { plural: "pizzerías", nombre: "Pizzería", promesa: "Pedidos con su avance, aviso al cliente por WhatsApp cuando sale su pizza y lo vendido del día." },
  pasteleria: { plural: "pastelerías", nombre: "Pastelería", promesa: "Pedidos por encargo con fecha de entrega y anticipo, y aviso al cliente cuando su pastel está listo." },
  veterinaria: { plural: "veterinarias", nombre: "Veterinaria", promesa: "Agenda de citas, recordatorio por WhatsApp y aviso cuando le toca vacuna a cada mascota." },
  dentista: { plural: "consultorios dentales", nombre: "Consultorio", promesa: "Agenda de citas, confirmación por WhatsApp y recordatorio de limpieza a cada paciente." },
} as const;

export type Giro = keyof typeof GIROS;
