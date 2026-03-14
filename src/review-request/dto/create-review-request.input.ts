import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateReviewRequestInput {
  @Field()
  customerName: string;

  @Field()
  email: string;

  @Field()
  businessId: string;

  @Field()
  platform: string;
}
