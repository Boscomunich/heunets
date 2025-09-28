import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create.dto';
import { Request } from 'express';
import { TokenPayload } from 'src/auth/auth.service';
import { Types } from 'mongoose';
import { CreateApplicationDto } from 'src/applications/dto/create.dto';
import { Roles } from 'src/decorators/role.decorator';
import { UserRole } from 'src/schemas/user.schema';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TasksService) {}

  @Roles(UserRole.CONTRIBUTOR)
  @Post()
  async createTask(@Body() data: CreateTaskDto, @Req() req: Request) {
    const user = req.user as TokenPayload;
    const response = await this.taskService.createTasks(data, user.userId);
    return response;
  }

  @Roles(UserRole.VOLUNTEER)
  @Get()
  async getTasks() {
    const response = await this.taskService.getAllTasks();
    return response;
  }

  @Roles(UserRole.CONTRIBUTOR)
  @Get('my-posted-tasks')
  async getTasksByUser(@Req() req: Request) {
    const user = req.user as TokenPayload;
    const response = await this.taskService.getTasksByUser(user.userId);
    return response;
  }
  @Roles(UserRole.CONTRIBUTOR)
  @Get(':id/applications')
  async getTaskApplications(@Param('id') data: Types.ObjectId) {
    const response = await this.taskService.getTaskApplications(data);
    return response;
  }

  @Roles(UserRole.VOLUNTEER)
  @Post(':id/apply')
  async applyToTask(
    @Param('id') taskId: string,
    @Body() data: CreateApplicationDto,
    @Req() req: Request,
  ) {
    const user = req.user as TokenPayload;
    data.taskId = taskId;
    const application = await this.taskService.applyToTask(data, user.userId);
    return application;
  }
}
