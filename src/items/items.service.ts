import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { EntityManager, Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Listing } from './entities/listing.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemRepository: Repository<Item>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createItemDto: CreateItemDto) {
    const listing = this.entityManager.create(Listing, {
      description: createItemDto.listing.description,
      rating: 0,
    });
    const savedListing = await this.entityManager.save(listing);

    const item = this.entityManager.create(Item, {
      name: createItemDto.name,
      public: createItemDto.public,
      listing: savedListing,
      comments: createItemDto.comments,
    });
    return await this.entityManager.save(item);
  }

  async findAll() {
    return await this.itemRepository.find({
      relations: {
        listing: true,
        comments: true,
      },
    });
  }

  async findOne(id: number) {
    return await this.itemRepository.findOne({
      where: { id },
      relations: {
        listing: true,
        comments: true,
      },
    });
  }

  async update(id: number, updateItemDto: UpdateItemDto) {
    const item = await this.itemRepository.findOne({
      where: { id },
      relations: {
        listing: true,
        comments: true,
      },
    });
    if (!item) {
      throw new NotFoundException(`Item with id ${id} not found`);
    }
    if (updateItemDto.name !== undefined) {
      item.name = updateItemDto.name;
    }
    if (updateItemDto.public !== undefined) {
      item.public = updateItemDto.public;
    }
    if (updateItemDto.listing !== undefined) {
      if (item.listing) {
        item.listing.description = updateItemDto.listing.description;
      } else {
        const listing = this.entityManager.create(Listing, {
          description: updateItemDto.listing.description,
          rating: 0,
        });
        item.listing = await this.entityManager.save(listing);
      }
    }
    await this.entityManager.save(item);
    return item;
  }

  async remove(id: number) {
    await this.itemRepository.delete(id);
  }
}
