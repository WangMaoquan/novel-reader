import { Module, forwardRef } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeriesModule } from './modules/series/series.module';
import { BooksModule } from './modules/books/books.module';
import { BookFilesModule } from './modules/book-files/book-files.module';
import { ChaptersModule } from './modules/chapters/chapters.module';
import { ManifestItemsModule } from './modules/manifest-items/manifest-items.module';
import { UsersModule } from './modules/users/users.module';
import { UserBooksModule } from './modules/user-books/user-books.module';
import { ReadingHistoryModule } from './modules/reading-history/reading-history.module';
import { BookmarksModule } from './modules/bookmarks/bookmarks.module';
import { HighlightsModule } from './modules/highlights/highlights.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const nodeEnv = configService.get('NODE_ENV');
        const isProduction = nodeEnv === 'production';
        const databaseUrl = configService.get('DATABASE_URL');
        const datebaseName = configService.get('DATABASE_DB_NAME');
        if (databaseUrl) {
          return {
            type: 'postgres',
            url: databaseUrl,
            database: datebaseName,
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            synchronize: !isProduction,
            autoLoadEntities: true,
            migrations: ['src/migrations/**/*.ts'],
            cli: {
              migrationsDir: 'src/migrations',
            },
            extra: {
              connectionLimit: 10,
            },
          };
        }

        return {
          type: 'postgres',
          host: configService.get('DB_HOST', 'localhost'),
          port: configService.get('DB_PORT', 5432),
          username: configService.get('DB_USERNAME'),
          password: configService.get('DB_PASSWORD'),
          database: configService.get('DB_DATABASE'),
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          synchronize: !isProduction,
          autoLoadEntities: true,
          migrations: ['src/migrations/**/*.ts'],
          cli: {
            migrationsDir: 'src/migrations',
          },
          extra: {
            connectionLimit: 10,
          },
        };
      },
      inject: [ConfigService],
    }),
    SeriesModule,
    BooksModule,
    forwardRef(() => BookFilesModule),
    forwardRef(() => ChaptersModule),
    forwardRef(() => ManifestItemsModule),
    UsersModule,
    UserBooksModule,
    ReadingHistoryModule,
    BookmarksModule,
    HighlightsModule,
    AuthModule,
  ],
})
export class AppModule {}
