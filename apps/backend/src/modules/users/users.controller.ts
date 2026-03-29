import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * 获取用户列表
   * GET /api/users?page=1&limit=10
   */
  @Get()
  async findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    // TODO: 伪代码 - 获取用户列表
    // 1. 验证分页参数
    // 2. 调用 usersService.findAll(page, limit)
    // 3. 返回用户列表和总数

    return {
      message: '获取用户列表 - 待实现',
      data: [],
      total: 0,
      page: page || 1,
      limit: limit || 10,
    };
  }

  /**
   * 根据ID获取用户详情
   * GET /api/users/:id
   */
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    // TODO: 伪代码 - 获取单个用户
    // 1. 验证用户ID
    // 2. 调用 usersService.findOne(id)
    // 3. 如果用户不存在，抛出404错误
    // 4. 返回用户信息

    return {
      message: `获取用户 ${id} 详情 - 待实现`,
      data: null,
    };
  }

  /**
   * 创建新用户
   * POST /api/users
   */
  @Post()
  async create(@Body() _createUserDto: Record<string, unknown>) {
    // TODO: 伪代码 - 创建用户
    // 1. 验证请求体数据格式
    // 2. 检查用户名是否已存在
    // 3. 加密用户密码
    // 4. 调用 usersService.create(userData)
    // 5. 返回创建的用户信息（不含密码）

    return {
      message: '创建用户 - 待实现',
      data: null,
    };
  }

  /**
   * 更新用户信息
   * PUT /api/users/:id
   */
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() _updateUserDto: Record<string, unknown>,
  ) {
    // TODO: 伪代码 - 更新用户
    // 1. 验证用户ID
    // 2. 检查用户是否存在
    // 3. 验证更新数据的权限
    // 4. 调用 usersService.update(id, userData)
    // 5. 返回更新后的用户信息

    return {
      message: `更新用户 ${id} - 待实现`,
      data: null,
    };
  }

  /**
   * 删除用户
   * DELETE /api/users/:id
   */
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    // TODO: 伪代码 - 删除用户
    // 1. 验证用户ID
    // 2. 检查用户是否存在
    // 3. 验证删除权限
    // 4. 调用 usersService.remove(id)
    // 5. 返回成功消息

    return {
      message: `删除用户 ${id} - 待实现`,
      success: true,
    };
  }
}
