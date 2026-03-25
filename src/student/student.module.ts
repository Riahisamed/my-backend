import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { FiliereModule } from 'src/filiere/filiere.module'; // 👈 زيد هذا
@Module({
  imports: [PrismaModule, FiliereModule], // 👈 زيد هذا
  controllers: [StudentController],
  providers: [StudentService],

})
export class StudentModule {}