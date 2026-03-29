import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import * as morgan from 'morgan';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 全局异常过滤器
  app.useGlobalFilters(new HttpExceptionFilter());

  // Morgan 日志中间件
  app.use(morgan('dev'));

  // CORS 配置
  app.enableCors({
    origin: '*',
    credentials: true,
  });

  // 全局前缀
  app.setGlobalPrefix('api');

  // 开发环境监听所有网络接口，局域网可访问
  const host = process.env.NODE_ENV === 'production' ? 'localhost' : '0.0.0.0';
  await app.listen(3000, host);
  console.log(`Backend running on http://${host}:3000`);
}

bootstrap();
