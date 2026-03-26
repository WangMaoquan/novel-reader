import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as morgan from 'morgan';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Morgan 日志中间件
  app.use(morgan('dev'));

  // CORS 配置
  app.enableCors({
    origin: '*',
    credentials: true,
  });

  // 全局前缀
  app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('Backend running on http://localhost:3000');
}

bootstrap();
