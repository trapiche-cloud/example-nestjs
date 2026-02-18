import { Controller, Get, Post } from '@nestjs/common'
import { AppService } from './app.service'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getInfo() {
    return this.appService.getInfo()
  }

  @Get('counter')
  getCounter() {
    return this.appService.getCounter()
  }

  @Post('counter/increment')
  increment() {
    return this.appService.increment()
  }

  @Post('counter/decrement')
  decrement() {
    return this.appService.decrement()
  }
}
