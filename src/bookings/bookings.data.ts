export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-14', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'วิภา รักเรียน', date: '2026-12-14', startHour: 13, hours: 1 },
  { id: 3, room: 'R302', bookedBy: 'ณัฐพล แสนสุข', date: '2026-12-14', startHour: 10, hours: 3 },
  { id: 4, room: 'R401', bookedBy: 'สมชาย ใจดี', date: '2026-12-15', startHour: 8, hours: 4 },
  { id: 5, room: 'R401', bookedBy: 'มาลี ศรีสวัสดิ์', date: '2026-12-15', startHour: 14, hours: 2 },
  { id: 6, room: 'R402', bookedBy: 'ณัฐพล แสนสุข', date: '2026-12-15', startHour: 9, hours: 1 },
  { id: 7, room: 'R302', bookedBy: 'วิภา รักเรียน', date: '2026-12-16', startHour: 15, hours: 2 },
  { id: 8, room: 'R301', bookedBy: 'อนุชา พรหมมา', date: '2026-12-16', startHour: 10, hours: 2 },
  { id: 9, room: 'R402', bookedBy: 'มาลี ศรีสวัสดิ์', date: '2026-12-16', startHour: 16, hours: 3 },
  { id: 10, room: 'R302', bookedBy: 'สมชาย ใจดี', date: '2026-12-17', startHour: 11, hours: 2 },
];