import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt/jwt.strategy';
import { PrismaModule } from '../prisma/prisma.module'; // 👈 أضف هذا

@Module({
imports: [
  PrismaModule,
  PassportModule.register({ defaultStrategy: 'jwt' }),
  JwtModule.register({
    secret: 'supersecretkey',
    signOptions: { expiresIn: '1d' },
  }),
],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [PassportModule], // 👈 مهم
})
export class AuthModule {}