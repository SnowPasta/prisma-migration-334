import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, type Menu } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { paginate } from '../common/helpers.js';
import type {
  CreateMenuDto, QueryMenusDto, UpdateMenuDto,
} from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ shop, category, maxPrice, page, limit }: QueryMenusDto) {
    const rows = await this.prisma.menu.findMany({
      where: {
        shop,
        category,
        price: maxPrice === undefined ? undefined : { lte: maxPrice },
      },
      orderBy: { id: 'asc' },
    });
    return paginate(rows.map((m) => this.toResponse(m)), page, limit);
  }

  async search(q: string) {
    const k = q.toLowerCase();
    const rows = await this.prisma.menu.findMany({ orderBy: { id: 'asc' } });
    return rows
      .filter((m) => `${m.name} ${m.shop}`.toLowerCase().includes(k))
      .map((m) => this.toResponse(m));
  }

  async findOne(id: number) {
    const menu = await this.prisma.menu.findUnique({ where: { id } });
    if (!menu) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return this.toResponse(menu);
  }

  async create(data: CreateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.create({ data }));
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, data: UpdateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.update({ where: { id }, data }));
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toResponse(menu: Menu) {
    return { ...menu, price: menu.price.toNumber() };
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;
    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [{ field: 'sku', message: 'SKU นี้ถูกใช้ไปแล้ว' }],
      });
    }
    return error;
  }
}