import {
  Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { SearchSchema, type SearchDto } from '../common/schemas.js';
import {
  CreateMenuSchema, UpdateMenuSchema, QueryMenusSchema, MenuIdSchema,
  type CreateMenuDto, type UpdateMenuDto, type QueryMenusDto, type MenuIdDto,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto) {
    return this.service.findAll(query);
  }

  @Get('search')
  async search(@Query(new ZodValidationPipe(SearchSchema)) query: SearchDto) {
    return { data: await this.service.search(query.q) };
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto,
  ): Promise<void> {
    await this.service.remove(id);
  }
}