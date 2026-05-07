import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { About, AboutDocument } from './entities/about.entity';
import { CreateAboutDto } from './dto/create-about.dto';

@Injectable()
export class AboutService {
  constructor(
    @InjectModel(About.name) private aboutModel: Model<AboutDocument>,
  ) {}

  create(createAboutDto: CreateAboutDto) {
    const createdAbout = new this.aboutModel(createAboutDto);
    return createdAbout.save();
  }

  findAll() {
    return this.aboutModel.find().exec();
  }

  findOne(id: string) {
    return this.aboutModel.findById(id).exec();
  }

  update(id: string, updateAboutDto: CreateAboutDto) {
    return this.aboutModel.findByIdAndUpdate(
      id,
      updateAboutDto,
      { new: true },
    ).exec();
  }

  remove(id: string) {
    return this.aboutModel.findByIdAndDelete(id).exec();
  }
}