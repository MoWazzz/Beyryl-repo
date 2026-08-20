import { CreateListingDto } from './create-listing-dto';
import { CreateCommentDto } from './create-comment.dto';

export class CreateItemDto {
  name!: string;
  public!: boolean;
  listing!: CreateListingDto;
  comments?: CreateCommentDto[];
}
