import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import { ResponseService } from 'src/response/response.service';
import { business } from 'src/business';

@Injectable()
export class UserService {
  constructor(private readonly ResponseService: ResponseService) {}

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    const code = business.OPERATE_SUCCESS.code;
    const message = business.OPERATE_SUCCESS.message;
    return this.ResponseService.success('This action returns all user', message, code);
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
