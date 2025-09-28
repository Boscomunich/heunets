import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from 'src/schemas/task.schema';
import { CreateTaskDto } from './dto/create.dto';
import { ApplicationsService } from 'src/applications/applications.service';
import { CreateApplicationDto } from 'src/applications/dto/create.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    private readonly applicationService: ApplicationsService,
  ) {}

  async createTasks(data: CreateTaskDto, createdBy: Types.ObjectId) {
    const task = new this.taskModel({
      ...data,
      createdBy,
    });
    await task.save();
    return task;
  }

  async getAllTasks() {
    const tasks = await this.taskModel.find({}).sort({ createdAt: -1 });
    return tasks;
  }

  async getTasksByUser(id: Types.ObjectId) {
    const tasks = await this.taskModel
      .find({ createdBy: id })
      .sort({ createdAt: -1 });
    return tasks;
  }

  async getTaskApplications(id: Types.ObjectId) {
    const application = await this.applicationService.getApplicationByTasks(id);
    return application;
  }

  async applyToTask(data: CreateApplicationDto, userId: Types.ObjectId) {
    const application = await this.applicationService.createApplication(
      data,
      userId,
    );
    return application;
  }
}
