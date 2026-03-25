import { Controller, Patch, Body, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Patch('profile')
  updateProfile(
    @CurrentUser() user: { id: number },
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.updateProfile(user.id, updateUserDto);
  }

  @Patch('password')
  changePassword(
    @CurrentUser() user: { id: number },
    @Body() body: { oldPassword: string; newPassword: string },
  ) {
    return this.userService.changePassword(
      user.id,
      body.oldPassword,
      body.newPassword,
    );
  }
}
