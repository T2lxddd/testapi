import { Controller,Post,Body,UnauthorizedException, Get, Delete, } from '@nestjs/common';
import { AuthService } from './auth.service';
import { get } from 'http';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() credentials: { username: string; password: string }) {
        const user = await this.authService.validateUser(credentials.username, credentials.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        return { message: 'Login success', userId: user.id,
            username: user.username
         };
    }
    @Get('test')
    test() {
        return { message: 'Test endpoint is working!' };
    }
    
    @Post('register')
    async register(@Body() credentials: { username: string; password: string }) {
        const existingUser = await this.authService.validateUser(credentials.username, credentials.password);
        if (existingUser) {
            throw new UnauthorizedException('User already exists');
        }
        const newUser = await this.authService.createUser(credentials.username, credentials.password);
        return { message: 'Registration success', userId: newUser.id, username: newUser.username };
}
    @Delete('delete')
    async delete(@Body() credentials: { username: string; password: string }) {
        const user = await this.authService.validateUser(credentials.username, credentials.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        await this.authService.deleteUser(user.id);
        return { message: 'User deleted successfully' };
}
}
