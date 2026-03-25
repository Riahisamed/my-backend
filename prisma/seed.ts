import { PrismaClient, BacType } from "@prisma/client"
import guide from "./guide.json"

const prisma = new PrismaClient()

function mapBacType(text: string): BacType {

  const t = text.trim()

  if (t.includes("رياض")) return BacType.MATH
  if (t.includes("علوم تجريبية")) return BacType.SVT
  if (t.includes("اقتصاد")) return BacType.ECO
  if (t.includes("تقنية")) return BacType.TECH
  if (t.includes("اعلامية")) return BacType.INFO

  if (
    t.includes("آداب") ||
    t.includes("اداب") ||
    t.includes("الآداب")
  ) return BacType.LETTRES

  if (t.includes("رياضة")) return BacType.SPORT

  return BacType.MATH // fallback
}

async function main() {

  for (const item of guide) {

    const filiere = await prisma.filiere.upsert({
      where: { code: item.code },
      update: {},
      create: {
        code: item.code,
        program: item.program,
        institution: item.institution,
        formula: item.formula
      }
    })

    // 🧹 نحذف القديم
    await prisma.filiereBac.deleteMany({
      where: { filiereId: filiere.id }
    })

    for (const bac of item.bacTypes) {

      const type = mapBacType(bac.type)

      await prisma.filiereBac.create({
        data: {
          type,
          capacity: bac.capacity,
          lastScore: bac.lastScore,
          filiereId: filiere.id
        }
      })
    }
  }

  console.log("✅ Guide imported correctly")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())