import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { create } from 'domain';
import { DataSource } from 'typeorm';

@Injectable()
export class AuthService {
    constructor(@InjectDataSource() private dataSource: DataSource) {}
    async validateUser(username: string, password: string): Promise<any> {
        const user = await this.dataSource.query(`SELECT * FROM "user_data" WHERE username = $1 AND password = $2`,
             [username, password],);
        return user[0] || null;
    }
    async createUser(username: string, password: string): Promise<any> {
    const result = await this.dataSource.query(`INSERT INTO "user_data" (username, password) VALUES ($1, $2) RETURNING *`,
         [username, password],);
    return result[0];
}
async deleteUser(userId: number): Promise<void> {
    await this.dataSource.query(`DELETE FROM "user_data" WHERE id = $1`, [userId]); }


}


    
