import { IsDate, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    username: string
    @IsOptional()
    @IsString()
    password?: string
    @IsInt()
    roomId: number
    @IsDate()
    startTime: Date
    @IsDate()
    endTime: Date
}
