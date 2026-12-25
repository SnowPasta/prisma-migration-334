import { Injectable, NotFoundException } from '@nestjs/common';
import { type Equipment, equipments } from './equipments.data.js';
import { paginate } from '../common/helpers.js';
import { type QueryEquipmentsDto } from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((e) => ({ ...e }));
  private nextId = 11;

  findAll({ type, status, page, limit }: QueryEquipmentsDto) {
    const filtered = this.items.filter(
      (e) => (!type || e.type === type) && (!status || e.status === status),
    );
    return paginate(filtered, page, limit);
  }

  search(q: string) {
    const k = q.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((e) => e.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    return item;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}