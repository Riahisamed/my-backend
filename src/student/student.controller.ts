import { Controller, Get, Post, Body, Param, Query, Put } from '@nestjs/common'
import { StudentService } from './student.service'
import { AuthGuard } from '@nestjs/passport'
import { Public } from '../auth/public.decorator';
import { Req, UseGuards } from "@nestjs/common"
import { FiliereService } from 'src/filiere/filiere.service';
@Controller('student')
export class StudentController {

constructor(
  private readonly studentService: StudentService,
  private readonly filiereService: FiliereService // 👈 زيد هذا
) {}

/////////////////////////////
// جلب الطلبة (محمي)
/////////////////////////////

@UseGuards(AuthGuard('jwt'))
@Get()
findAll(){
return this.studentService.findAll()
}

/////////////////////////////
// إنشاء طالب
/////////////////////////////



@UseGuards(AuthGuard('jwt'))
@Post()
create(@Body() body:any, @Req() req){
  return this.studentService.create(body, req.user.userId)
}

/////////////////////////////
// FG principale (بدون حماية)
/////////////////////////////
/////////////////////////////
// FG principale
/////////////////////////////
@Public()
@Post("calculate-fg")
calculateFG(@Body() body:any){

const FG = this.studentService.calculateFG(body)

return { FG:Number(FG.toFixed(2)) }

}

@Public()
@Post("calculate-fg-controle")
calculateFGControle(@Body() body:any){

const math = this.studentService.calculateControlSubject(
body.mathMain,
body.mathControl
)

const physics = this.studentService.calculateControlSubject(
body.physicsMain,
body.physicsControl
)

const svt = this.studentService.calculateControlSubject(
body.svtMain,
body.svtControl
)

const bacAverage = this.studentService.calculateControlAverage(
body.mgMain,
body.mgControl
)

const FG = this.studentService.calculateFG({
...body,
math,
physics,
svt,
bacAverage
})

return { FG:Number(FG.toFixed(2)) }

}

@UseGuards(AuthGuard('jwt'))
@Put("update")
update(@Req() req, @Body() body:any){
return this.studentService.update(req.user.userId, body)}
/////////////////////////////
// Orientation (محمي)
/////////////////////////////
@Public()
@Get('me/orientation')
@Public() // 🔥 نحيو auth باش ما يصيرش مشكل token
async orientation() {

  const filieres = await this.filiereService.findAll()

  console.log("FILIERES COUNT:", filieres.length)

  return filieres
}

@Public()
@UseGuards(AuthGuard('jwt'))
@Get("me")
getMyStudent(@Req() req){
  return this.studentService.getByUser(req.user.userId)
}

@UseGuards(AuthGuard('jwt'))
@Get(':id')
findOne(@Param('id') id: string) {
  return this.studentService.findOne(+id)
}
@Public()
@Post("calculate-t")
calculateT(@Body() body:any){

  const T = this.studentService.calculateT(
    body.student,
    body.formula
  )

  return { T }
}


}