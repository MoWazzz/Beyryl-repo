import { Module } from '@nestjs/common';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';
import { Item } from './entities/item.entity';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { Listing } from './entities/listing.entity';
import { Comment } from './entities/comment.entity';
import { AuthModule } from 'src/auth/auth.module';
import { RolesGuard } from 'src/auth/guards/roles.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Item, Listing, Comment]), AuthModule],
  controllers: [ItemsController],
  providers: [ItemsService, RolesGuard],
})
export class ItemsModule {}
