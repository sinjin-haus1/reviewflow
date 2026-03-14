import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ReviewRequest, ReviewRequestSchema } from './review-request.model';
import { ReviewRequestService } from './review-request.service';
import { ReviewRequestResolver } from './review-request.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ReviewRequest.name, schema: ReviewRequestSchema },
    ]),
  ],
  providers: [ReviewRequestService, ReviewRequestResolver],
})
export class ReviewRequestModule {}
