import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import path from 'path';

export type User = {
  userId: number;
  name: string;
  username: string;
  password: string;
};

@Injectable()
export class UsersService {
  constructor(private readonly configService: ConfigService) {
    if (!this.configService.get<string>('USERS_FILE')) {
      throw new Error('USERS_FILE must be set in environment variables');
    }

    this.usersFile = this.configService.get<string>('USERS_FILE')!;
  }

  private usersFile: string;
  async findOne(username: string): Promise<User | undefined> {
    return new Promise((resolve) => {
      const usersFilePath = path.join(__dirname, '../../', this.usersFile);
      const usersData = fs.readFileSync(usersFilePath, 'utf-8');
      const users = JSON.parse(usersData) as User[];

      resolve(users.find((user) => user.username === username));
    });
  }
}
