import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { PermissionGuard } from '../permission.guard';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UpdateUserDto } from 'src/dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseGuards(new PermissionGuard('CREATE'))
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Get()
  @UseGuards(new PermissionGuard('VIEW'))
  findAll() {
    return this.usersService.findAll();
  }

  @Patch(':id')
  @UseGuards(new PermissionGuard('EDIT'))
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(+id, dto);
  }

  @Delete(':id')
  @UseGuards(new PermissionGuard('DELETE'))
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  @Get('managed/:id')
  findManaged(@Param('id') id: string) {
    return this.usersService.managedUsers(+id);
  }
}
