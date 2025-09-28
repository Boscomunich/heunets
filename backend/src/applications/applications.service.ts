import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Application,
  ApplicationDocument,
} from 'src/schemas/application.schema';
import { CreateApplicationDto } from './dto/create.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name)
    private applicationModel: Model<ApplicationDocument>,
  ) {}

  async createApplication(data: CreateApplicationDto, userId: Types.ObjectId) {
    const application = new this.applicationModel({
      message: data.message,
      taskId: data.taskId,
      userId,
    });
    await application.save();
    return application;
  }

  async getApplicationByTasks(id: Types.ObjectId) {
    const application = await this.applicationModel.find({ taskId: id });
    return application;
  }
}
