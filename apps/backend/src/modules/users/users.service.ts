import { Injectable } from '@nestjs/common';
import { Users } from './users.entity';

@Injectable()
export class UsersService {
  // TODO: 伪代码 - 实际项目中这里会注入 Repository
  // constructor(
  //   @InjectRepository(Users)
  //   private usersRepository: Repository<Users>,
  // ) {}

  /**
   * 获取用户列表
   */
  async findAll(page: number = 1, limit: number = 10): Promise<{ data: Users[]; total: number }> {
    // TODO: 伪代码 - 数据库查询逻辑
    // const [users, total] = await this.usersRepository.findAndCount({
    //   skip: (page - 1) * limit,
    //   take: limit,
    //   order: { createdAt: 'DESC' },
    // });
    //
    // // 移除敏感信息（如密码）
    // const sanitizedUsers = users.map(user => {
    //   const { passwordHash, ...result } = user;
    //   return result;
    // });
    //
    // return { data: sanitizedUsers, total };

    console.log(`查找用户列表: 页码=${page}, 每页=${limit}`);
    return { data: [], total: 0 };
  }

  /**
   * 根据ID查找用户
   */
  async findOne(id: number): Promise<Users | null> {
    // TODO: 伪代码 - 数据库查询逻辑
    // const user = await this.usersRepository.findOne({ where: { id } });
    // if (!user) {
    //   throw new NotFoundException(`用户 ${id} 不存在`);
    // }
    //
    // // 移除敏感信息
    // const { passwordHash, ...result } = user;
    // return result as Users;

    console.log(`查找用户: ID=${id}`);
    return null;
  }

  /**
   * 创建新用户
   */
  async create(userData: Partial<Users>): Promise<Users> {
    // TODO: 伪代码 - 创建用户逻辑
    // // 检查用户名是否已存在
    // const existingUser = await this.usersRepository.findOne({
    //   where: { username: userData.username }
    // });
    // if (existingUser) {
    //   throw new ConflictException('用户名已存在');
    // }
    //
    // // 加密密码
    // const hashedPassword = await bcrypt.hash(userData.passwordHash, 10);
    //
    // // 创建用户
    // const newUser = this.usersRepository.create({
    //   ...userData,
    //   passwordHash: hashedPassword,
    // });
    //
    // return await this.usersRepository.save(newUser);

    console.log('创建用户:', userData);
    return {} as Users;
  }

  /**
   * 更新用户信息
   */
  async update(id: number, userData: Partial<Users>): Promise<Users> {
    // TODO: 伪代码 - 更新用户逻辑
    // const user = await this.usersRepository.findOne({ where: { id } });
    // if (!user) {
    //   throw new NotFoundException(`用户 ${id} 不存在`);
    // }
    //
    // // 如果更新用户名，检查是否冲突
    // if (userData.username && userData.username !== user.username) {
    //   const existingUser = await this.usersRepository.findOne({
    //     where: { username: userData.username }
    //   });
    //   if (existingUser) {
    //     throw new ConflictException('用户名已存在');
    //   }
    // }
    //
    // // 合并更新数据
    // Object.assign(user, userData);
    //
    // return await this.usersRepository.save(user);

    console.log(`更新用户 ${id}:`, userData);
    return {} as Users;
  }

  /**
   * 删除用户
   */
  async remove(id: number): Promise<void> {
    // TODO: 伪代码 - 删除用户逻辑
    // const user = await this.usersRepository.findOne({ where: { id } });
    // if (!user) {
    //   throw new NotFoundException(`用户 ${id} 不存在`);
    // }
    //
    // await this.usersRepository.remove(user);

    console.log(`删除用户: ID=${id}`);
  }

  /**
   * 根据用户名查找用户（用于登录）
   */
  async findByUsername(username: string): Promise<Users | null> {
    // TODO: 伪代码 - 按用户名查找
    // return await this.usersRepository.findOne({ where: { username } });

    console.log(`按用户名查找: ${username}`);
    return null;
  }
}
