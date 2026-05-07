import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Blog, BlogDocument } from './entities/blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private blogModel: Model<BlogDocument>,
  ) {}

  create(createBlogDto: CreateBlogDto) {
    const createdBlog = new this.blogModel(createBlogDto);
    return createdBlog.save();
  }

  findAll() {
    return this.blogModel.find().exec();
  }

  findOne(id: string) {
    return this.blogModel.findById(id).exec();
  }

  update(id: string, updateBlogDto: CreateBlogDto) {
    return this.blogModel.findByIdAndUpdate(
      id,
      updateBlogDto,
      { new: true },
    ).exec();
  }

  remove(id: string) {
    return this.blogModel.findByIdAndDelete(id).exec();
  }
}