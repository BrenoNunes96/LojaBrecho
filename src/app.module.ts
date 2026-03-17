import { Module} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { hostname } from 'os';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [TypeOrmModule.forRoot({
  username:'root',
  password:'root',
  synchronize:true,
  database:'db_brecho',
  host:'localhost',
  type:'mysql',
  port:3306,
  entities:[]
  
  
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
