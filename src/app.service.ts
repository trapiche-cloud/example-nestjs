import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  private counter = 0

  getInfo() {
    return { app: 'example-nestjs', framework: 'nestjs' }
  }

  getCounter() {
    return { count: this.counter }
  }

  increment() {
    this.counter++
    return { count: this.counter }
  }

  decrement() {
    this.counter--
    return { count: this.counter }
  }
}
