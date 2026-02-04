import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { ResponseModule } from 'src/response/response.module';

@Module({
  controllers: [UserController],
  providers: [UserService],
  imports: [ResponseModule],
})
export class UserModule {}
