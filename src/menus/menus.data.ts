export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวมันไก่', shop: 'ร้านป้าแดง', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 2, name: 'ข้าวกะเพราหมูสับ', shop: 'ร้านป้าแดง', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือ', shop: 'ร้านลุงสม', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 4, name: 'ผัดไทยกุ้งสด', shop: 'ร้านลุงสม', category: 'noodle', price: 60, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น', shop: 'ร้านน้ำใจ', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6, name: 'โกโก้เย็น', shop: 'ร้านน้ำใจ', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมแม่โจ้', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านขนมแม่โจ้', category: 'dessert', price: 70, spicyLevel: 0 },
  { id: 9, name: 'ข้าวผัดพริกแกงกุ้ง', shop: 'ร้านป้าแดง', category: 'rice', price: 85, spicyLevel: 4 },
  { id: 10, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ร้านลุงสม', category: 'noodle', price: 55, spicyLevel: 4 },
];