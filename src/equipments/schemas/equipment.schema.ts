import { z } from 'zod';
import { paging } from '../../common/schemas.js';

export const EquipmentTypeSchema = z.enum(['camera', 'laptop', 'sensor', 'projector']);
export const EquipmentStatusSchema = z.enum(['available', 'borrowed', 'repair']);

const EquipmentBase = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120, 'ชื่ออุปกรณ์ยาวเกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int('ราคาต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาต้องไม่ติดลบ').max(5000, 'ราคาต้องไม่เกิน 5000'),
  year: z.number().int('ปีต้องเป็นจำนวนเต็ม')
    .min(2550, 'ปี พ.ศ. ต้องตั้งแต่ 2550 ขึ้นไป').max(2569, 'ปี พ.ศ. ต้องไม่เกิน 2569'),
});

const repairIsFree = (d: { status?: string; pricePerDay?: number }) =>
  d.status !== 'repair' || d.pricePerDay === undefined || d.pricePerDay === 0;
const repairError = { message: 'อุปกรณ์ที่ส่งซ่อมต้องมี pricePerDay เป็น 0', path: ['pricePerDay'] };

export const CreateEquipmentSchema = EquipmentBase.refine(repairIsFree, repairError);

export const UpdateEquipmentSchema = EquipmentBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(repairIsFree, repairError);

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  ...paging,
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;