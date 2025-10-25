import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { StreamingService } from './streaming.service';



@Controller()
export class StreamingController {
    constructor(private readonly streamingService: StreamingService) { }

    @GrpcMethod('StreamingService', 'GenerateToken')
    async generateToken(data: { userId: string; roomName: string }) {
        return this.streamingService.generateToken(data.userId, data.roomName);
    }

    @GrpcMethod('StreamingService', 'CreateRoom')
    async createRoom(data: { roomName: string; maxParticipants?: number }) {
        return this.streamingService.createRoom(data.roomName, data.maxParticipants);
    }

    @GrpcMethod('StreamingService', 'EndRoom')
    async endRoom(data: { roomName: string }) {
        return this.streamingService.endRoom(data.roomName);
    }

    @GrpcMethod('StreamingService', 'GetActiveRooms')
    async getActiveRooms() {
        return this.streamingService.getActiveRooms();
    }

}
