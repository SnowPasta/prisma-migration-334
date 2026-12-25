export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Canon EOS 90D', type: 'camera', status: 'available', pricePerDay: 300, year: 2565 },
  { id: 2, name: 'โน้ตบุ๊ก Dell Latitude', type: 'laptop', status: 'borrowed', pricePerDay: 200, year: 2564 },
  { id: 3, name: 'เซ็นเซอร์อุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 20, year: 2566 },
  { id: 4, name: 'โปรเจคเตอร์ Epson EB-X06', type: 'projector', status: 'available', pricePerDay: 250, year: 2563 },
  { id: 5, name: 'โน้ตบุ๊ก ASUS TUF', type: 'laptop', status: 'available', pricePerDay: 220, year: 2567 },
  { id: 6, name: 'กล้อง Sony A6400', type: 'camera', status: 'repair', pricePerDay: 350, year: 2564 },
  { id: 7, name: 'เซ็นเซอร์ระยะ HC-SR04', type: 'sensor', status: 'available', pricePerDay: 15, year: 2565 },
  { id: 8, name: 'โปรเจคเตอร์ BenQ MS550', type: 'projector', status: 'borrowed', pricePerDay: 230, year: 2562 },
  { id: 9, name: 'โน้ตบุ๊ก Lenovo ThinkPad', type: 'laptop', status: 'repair', pricePerDay: 210, year: 2561 },
  { id: 10, name: 'เซ็นเซอร์ความชื้นดิน', type: 'sensor', status: 'borrowed', pricePerDay: 25, year: 2568 },
];