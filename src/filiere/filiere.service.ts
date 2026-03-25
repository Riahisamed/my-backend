import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FiliereService {

  constructor(private prisma: PrismaService) {}

  // جلب كل الشعب مع معلومات الباك
  async findAll() {
    return this.prisma.filiere.findMany({
      include: {
        bacTypes: true
      }
    });
  }

  // جلب شعبة واحدة
  async findOne(id: number) {
    return this.prisma.filiere.findUnique({
      where: { id },
      include: {
        bacTypes: true
      }
    });
  }

  // إنشاء شعبة جديدة (للأدمن)
  async create(data: any) {
    return this.prisma.filiere.create({
      data: {
        code: data.code,
        program: data.program,
        institution: data.institution,
        formula: data.formula,
        gov: data.gov
      }
    });
  }

  // إضافة معلومات الباك للشعبة
  async addBacInfo(filiereId: number, data: any) {
    return this.prisma.filiereBac.create({
      data: {
        type: data.type,
        capacity: data.capacity,
        lastScore: data.lastScore,
        filiereId: filiereId
      }
    });
  }

}