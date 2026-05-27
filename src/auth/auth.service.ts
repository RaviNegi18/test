import { Injectable ,UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "./auth.entity";
import { registerDto } from "./dtos/register.dto";
import * as bcrypt from 'bcryptjs';
import { loginDto } from "./dtos/login-dto";
import { JwtService } from '@nestjs/jwt';
@Injectable()

export class AuthService{
constructor(
@InjectRepository(UserEntity)
private userRepo:Repository<UserEntity>,
private jwt:JwtService
){}

async register(data:registerDto){
    const hashed=await bcrypt.hash(data.password,10)

    const newUser=this.userRepo.create({
        name:data.name,
        email:data.email,
        password:hashed
    })

 return this.userRepo.save(newUser)
}



async loginUser(data:loginDto){
    const user=await this.userRepo.findOne({where:{email:data.email}})

    if(!user) throw new UnauthorizedException("Invalid password")

        const isMatch=await bcrypt.compare(data.password, user.password);

        if(!isMatch) throw new UnauthorizedException("Invalid password")

            const token=await this.jwt.signAsync({id:user.id,email:user.email});

            return {message:"login success", token}
}



}




