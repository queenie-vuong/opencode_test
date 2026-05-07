import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BlogDocument = Blog & Document;

@Schema()
export class Blog {
  @Prop({ required: true })
  title: string;

  @Prop()
  excerpt: string;

  @Prop()
  imageUrl: string;

  @Prop()
  author: string;

  @Prop()
  date: string;

  @Prop()
  readTime: string;

  @Prop({ type: [String] })
  tags: string[];

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const BlogSchema = SchemaFactory.createForClass(Blog);