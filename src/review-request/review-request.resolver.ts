import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ReviewRequest } from './review-request.model';
import { ReviewRequestService } from './review-request.service';
import { CreateReviewRequestInput } from './dto/create-review-request.input';
import { UpdateReviewRequestInput } from './dto/update-review-request.input';

@Resolver(() => ReviewRequest)
export class ReviewRequestResolver {
  constructor(private readonly reviewRequestService: ReviewRequestService) {}

  @Query(() => [ReviewRequest])
  async reviewRequests(): Promise<ReviewRequest[]> {
    return this.reviewRequestService.findAll();
  }

  @Query(() => ReviewRequest, { nullable: true })
  async reviewRequest(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<ReviewRequest | null> {
    return this.reviewRequestService.findOne(id);
  }

  @Mutation(() => ReviewRequest)
  async createReviewRequest(
    @Args('createReviewRequestInput')
    createReviewRequestInput: CreateReviewRequestInput,
  ): Promise<ReviewRequest> {
    return this.reviewRequestService.create(createReviewRequestInput);
  }

  @Mutation(() => ReviewRequest)
  async updateReviewRequest(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateReviewRequestInput')
    updateReviewRequestInput: UpdateReviewRequestInput,
  ): Promise<ReviewRequest> {
    return this.reviewRequestService.update(id, updateReviewRequestInput);
  }

  @Mutation(() => ReviewRequest)
  async deleteReviewRequest(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<ReviewRequest> {
    return this.reviewRequestService.remove(id);
  }
}
