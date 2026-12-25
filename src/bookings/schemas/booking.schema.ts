import { z } from 'zod';
import { paging } from '../../common/schemas.js';

export const RoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);
export const DateStringSchema = z.iso.date({
  error: 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD และต้องมีอยู่จริงในปฏิทิน',
});

const BookingBase = z.object({
  room: RoomSchema,
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80, 'ชื่อผู้จองยาวเกิน 80 อักขระ'),
  date: DateStringSchema,
  startHour: z.number().int('startHour ต้องเป็นจำนวนเต็ม')
    .min(8, 'startHour ต้องไม่ต่ำกว่า 8').max(18, 'startHour ต้องไม่เกิน 18'),
  hours: z.number().int('hours ต้องเป็นจำนวนเต็ม')
    .min(1, 'hours ต้องไม่ต่ำกว่า 1').max(4, 'hours ต้องไม่เกิน 4'),
});

const endsByTwenty = (d: { startHour?: number; hours?: number }) =>
  d.startHour === undefined || d.hours === undefined || d.startHour + d.hours <= 20;
const endError = { message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา', path: ['hours'] };

export const CreateBookingSchema = BookingBase.refine(endsByTwenty, endError);

export const UpdateBookingSchema = BookingBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(endsByTwenty, endError);

export const QueryBookingsSchema = z.object({
  room: RoomSchema.optional(),
  date: DateStringSchema.optional(),
  ...paging,
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;