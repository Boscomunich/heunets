import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from 'src/schemas/user.schema';
import { CreateUserDto } from './dto/create.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findUserById(id: Types.ObjectId) {
    const user = await this.userModel.findById(id);
    return user;
  }

  async createUser(data: CreateUserDto) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(data.password, salt);
    const user = new this.userModel({
      name: data.name,
      email: data.email,
      role: data.role,
      password: hash,
    });
    try {
      await user.save();
    } catch (err: any) {
      if (err.code === 11000) {
        throw new ConflictException('Email already exists');
      }
      throw new InternalServerErrorException(
        'Something went wrong while creating user',
      );
    }
    const { password, ...result } = user.toObject();
    void password;
    return result;
  }

  async findAndVerifyUserPassword(email: string, password: string) {
    // Find the user by email
    const user = await this.userModel.findOne({ email });

    // If the user doesn't exist, throw an error
    if (!user) {
      throw new NotFoundException('Invalid email or password');
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // If the password is invalid, throw an error
    if (!isPasswordValid) {
      throw new NotFoundException('Invalid email or password');
    }

    // Return the user (excluding the password for security)
    return user;
  }
}
