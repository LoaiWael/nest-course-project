import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('user')
export class UserController {
	@Get()
	getUsers(@Query('name') name?: string) {
		const users = [
			{ id: 1, name: 'Loai Wael' },
			{ id: 2, name: 'Kareem Wael' },
			{ id: 3, name: 'Sara Wael' },
		];

		if (!name) {
			return users;
		}

		const query = name.toLowerCase();
		return users.filter((user) => user.name.toLowerCase().includes(query));
	}
	@Post()
	createUser(@Body() body: CreateUserDto) {
		return body;
	}
	@Put(':id')
	updateUserById(@Param('id') id: string, @Body() data: UpdateUserDto) {
		return { data: { id, ...data }, message: 'user updated' }
	}
	@Get(':id')
	getUserById(@Param('id') id: string) {
		return { id, name: 'Loai Wael' }
	}
}
