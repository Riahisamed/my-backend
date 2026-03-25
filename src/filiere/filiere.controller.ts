import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { FiliereService } from './filiere.service';

@Controller('filiere')
export class FiliereController {

  constructor(private filiereService: FiliereService) {}

  // إنشاء شعبة (للأدمن)
  @Post()
  create(@Body() body: any) {
    return this.filiereService.create(body);
  }

  // جلب كل الشعب
  @Get()
  findAll() {
    return this.filiereService.findAll();
  }

  // جلب شعبة واحدة
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.filiereService.findOne(+id);
  }

  // إضافة معلومات الباك لشعبة
  @Post(':id/bac')
  addBacInfo(
    @Param('id') id: string,
    @Body() body: any
  ) {
    return this.filiereService.addBacInfo(+id, body);
  }

}