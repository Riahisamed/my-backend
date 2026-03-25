import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

async register(email: string, password: string) {

const existingUser = await this.prisma.user.findUnique({
where: { email },
})

if(existingUser){
throw new BadRequestException("Email already exists")
}

const hashedPassword = await bcrypt.hash(password,10)

const user = await this.prisma.user.create({
data:{
email,
password: hashedPassword
}
})

console.log("USER CREATED:",user)

await this.prisma.student.create({
data:{
name: email,
bacType: "MATH",
bacAverage: 0,
french: 0,
english: 0,
userId: user.id
}
})

return {
message:"User created successfully",
user:{
id:user.id,
email:user.email,
role:user.role
}
}

}
  async login(email: string, password: string) {

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return {
  access_token: token,
  user: {
    id: user.id,
    email: user.email,
    role: user.role
  }
  };
}}