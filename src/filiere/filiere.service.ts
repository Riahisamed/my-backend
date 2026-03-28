import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { exec } from 'child_process'
import * as fs from 'fs'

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
  async importGuide(data: any[]) {

  // 🧨 نحيو القديم
  await this.prisma.filiereBac.deleteMany()
  await this.prisma.filiere.deleteMany()

  // 🔄 نعاودو نزرعو
  for (const item of data) {

    const filiere = await this.prisma.filiere.create({
      data: {
        code: item.code,
        program: item.program,
        institution: item.institution,
        formula: item.formula
      }
    })

    for (const bac of item.bacTypes) {
      await this.prisma.filiereBac.create({
        data: {
          type: bac.type,
          capacity: bac.capacity,
          lastScore: bac.lastScore,
          filiereId: filiere.id
        }
      })
    }
  }

  return { message: "Guide imported successfully" }
}
async processPdf(file: Express.Multer.File) {

  // 1️⃣ نحفظ PDF
  const filePath = `scripts/${file.originalname}`
  fs.writeFileSync(filePath, file.buffer)

  // 2️⃣ نشغّل Python
  await new Promise((resolve, reject) => {
    exec(`python scripts/convert.py ${filePath}`, (error, stdout, stderr) => {
      if (error) {
        console.error(stderr)
        return reject(error)
      }
      console.log(stdout)
      resolve(stdout)
    })
  })

  // 3️⃣ نقرى JSON
  const json = JSON.parse(
    fs.readFileSync('output.json', 'utf-8')
  )

  // 4️⃣ نعمل import للـ DB
  await this.importGuide(json)

  return { message: "PDF processed + DB updated 🔥" }
}
}