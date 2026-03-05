import {
  Get,
  Param,
  Controller,
  Post,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: createUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.userService.findOne(+id); // +id converts string to number
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body()
    updateData: { username?: string; email?: string; password?: string },
  ) {
    return this.userService.update(+id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.userService.remove(+id);
  }

  // @Get('/:username')
  // getUser(@Param('username') username: string) {
  //   return this.userService.getUser(username);
  // }

  // @Post('/')
  // createUser(@Body() body: createUserDto) {
  //   return this.userService.createUser(body);
  // }

  // @Patch('/:username')
  // updateUser(
  //   @Body() body: { username: string; email: string; password: string },
  // ) {
  //   return this.userService.updateUser(body);
  // }

  // @Delete('/users/:username')
  // deleteUser(@Param('username') username: string) {
  //   return this.userService.deleteUser(username);
  // }
}
