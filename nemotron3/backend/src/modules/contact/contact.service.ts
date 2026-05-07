import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Contact, ContactDocument } from './entities/contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(Contact.name) private contactModel: Model<ContactDocument>,
  ) {}

  create(createContactDto: CreateContactDto) {
    const createdContact = new this.contactModel(createContactDto);
    return createdContact.save();
  }

  findAll() {
    return this.contactModel.find().exec();
  }

  findOne(id: string) {
    return this.contactModel.findById(id).exec();
  }

  update(id: string, updateContactDto: CreateContactDto) {
    return this.contactModel.findByIdAndUpdate(
      id,
      updateContactDto,
      { new: true },
    ).exec();
  }

  remove(id: string) {
    return this.contactModel.findByIdAndDelete(id).exec();
  }
}