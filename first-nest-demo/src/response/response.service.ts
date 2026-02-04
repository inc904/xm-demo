import { Injectable } from '@nestjs/common';

@Injectable()
export class ResponseService {
  success(data: any = null, message: string = 'Success', code: number = 200) {
    return { data, message, code };
  }
  error(data: any = null, message: string = 'Error', code: number = 500) {
    return { data, message, code };
  }
}
