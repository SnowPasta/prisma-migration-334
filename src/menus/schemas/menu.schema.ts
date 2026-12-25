import { z } from 'zod';
import { paging } from '../../common/schemas.js';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);

const MenuBase = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(120, 'ชื่อเมนูยาวเกิน 120 อักขระ'),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(60, 'ชื่อร้านยาวเกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องไม่ต่ำกว่า 10').max(500, 'ราคาต้องไม่เกิน 500'),
  spicyLevel: z.number().int('spicyLevel ต้องเป็นจำนวนเต็ม')
    .min(0, 'spicyLevel ต้องไม่ติดลบ').max(5, 'spicyLevel ต้องไม่เกิน 5'),
    sku: z.string().trim().min(1, 'ต้องระบุ sku').max(20, 'sku ยาวเกิน 20 อักขระ'),
});

const NO_SPICY: readonly string[] = ['drink', 'dessert'];
const noSpicyDrinks = (d: { category?: string; spicyLevel?: number }) =>
  d.category === undefined || !NO_SPICY.includes(d.category)
  || d.spicyLevel === undefined || d.spicyLevel === 0;
const spicyError = { message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เป็น 0', path: ['spicyLevel'] };

export const CreateMenuSchema = MenuBase.refine(noSpicyDrinks, spicyError);

export const UpdateMenuSchema = MenuBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(noSpicyDrinks, spicyError);

export const QueryMenusSchema = z.object({
  shop: z.string().trim().min(1, 'shop ต้องไม่ว่าง').optional(),
  category: MenuCategorySchema.optional(),
  maxPrice: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce.number()
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  ...paging,
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;

export const MenuIdSchema = z.object({
  id: z.string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(z.number().int().min(-2_147_483_648).max(2_147_483_647)),
});
export type MenuIdDto = z.infer<typeof MenuIdSchema>;