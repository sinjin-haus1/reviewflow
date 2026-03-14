import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ReviewRequestDocument = ReviewRequest & Document;

@Schema({ timestamps: true })
export class ReviewRequest {
  @Prop({ required: true })
  customerName: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  businessId: string;

  @Prop({ required: true })
  platform: string;

  @Prop({ required: true, default: 'pending' })
  status: string;

  @Prop()
  sentAt: Date;

  @Prop()
  respondedAt: Date;
}

export const ReviewRequestSchema = SchemaFactory.createForClass(ReviewRequest);
