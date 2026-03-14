import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ReviewRequest, ReviewRequestDocument } from './review-request.model';
import { CreateReviewRequestInput } from './dto/create-review-request.input';
import { UpdateReviewRequestInput } from './dto/update-review-request.input';

@Injectable()
export class ReviewRequestService {
  constructor(
    @InjectModel(ReviewRequest.name)
    private reviewRequestModel: Model<ReviewRequestDocument>,
  ) {}

  async findAll(): Promise<ReviewRequest[]> {
    return this.reviewRequestModel.find().exec();
  }

  async findOne(id: string): Promise<ReviewRequest> {
    return this.reviewRequestModel.findById(id).exec();
  }

  async create(
    createReviewRequestInput: CreateReviewRequestInput,
  ): Promise<ReviewRequest> {
    const created = new this.reviewRequestModel({
      ...createReviewRequestInput,
      sentAt: new Date(),
    });
    return created.save();
  }

  async update(
    id: string,
    updateReviewRequestInput: UpdateReviewRequestInput,
  ): Promise<ReviewRequest> {
    return this.reviewRequestModel
      .findByIdAndUpdate(id, updateReviewRequestInput, { new: true })
      .exec();
  }

  async remove(id: string): Promise<ReviewRequest> {
    return this.reviewRequestModel.findByIdAndDelete(id).exec();
  }
}
