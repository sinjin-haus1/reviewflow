import { InputType, Field, ID } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class UpdateReviewRequestInput {
  @Field({ nullable: true })
  @IsOptional()
  customerName?: string;

  @Field({ nullable: true })
  @IsOptional()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  businessId?: string;

  @Field({ nullable: true })
  @IsOptional()
  platform?: string;

  @Field({ nullable: true })
  @IsOptional()
  status?: string;

  @Field({ nullable: true })
  @IsOptional()
  respondedAt?: Date;
}
