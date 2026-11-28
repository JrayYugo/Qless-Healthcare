import {
  Body, Controller, Delete, ForbiddenException, Get, Param,
  ParseIntPipe, Patch, Request, UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UpdatePatientDto } from './update-patient.dto';
import { PatientsService } from './patients.service';

@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientsController {
  constructor(private patientsService: PatientsService) {}

  // A patient may only access their own record
  private assertAccess(req: any, id: number) {
    if (req.user.role === 'Patient' && req.user.id !== id) {
      throw new ForbiddenException('You can only access your own record');
    }
  }

  @Get()
  @Roles('Admin', 'Receptionist')
  findAll() {
    return this.patientsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    this.assertAccess(req, id);
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePatientDto,
    @Request() req: any,
  ) {
    this.assertAccess(req, id);
    return this.patientsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.patientsService.remove(id);
  }
}