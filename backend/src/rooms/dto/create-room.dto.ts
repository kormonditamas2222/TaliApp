import { IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateRoomDto {
    @IsString()
    @IsNotEmpty()
    name: string
    @IsDate()
    startDate: Date
    @IsDate()
    endDate: Date
}
