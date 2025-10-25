import { Injectable, BadRequestException } from '@nestjs/common';
import { LivekitService } from '../livekit/livekit.service';

@Injectable()
export class StreamingService {
    constructor(private readonly livekitService: LivekitService) { }

    async generateToken(userId: string, roomName: string) {
        if (!userId?.trim()) {
            throw new BadRequestException('userId is required to generate a LiveKit token');
        }
        if (!roomName?.trim()) {
            throw new BadRequestException('roomName is required to generate a LiveKit token');
        }
        const token = await this.livekitService.generateToken(userId, roomName);
        const roomUrl = process.env.LIVEKIT_URL;
        if (!roomUrl) {
            throw new BadRequestException('LIVEKIT_URL is not configured');
        }
        return { token, roomUrl };
    }

    async createRoom(roomName: string, maxParticipants = 10) {
        const room = await this.livekitService.createRoom(roomName, maxParticipants);
        return { roomSid: room.sid, roomName: room.name };
    }

    async endRoom(roomName: string) {
        await this.livekitService.endRoom(roomName);
        return { success: true };
    }

    async getActiveRooms() {
        const rooms = await this.livekitService.listRooms();
        return {
            rooms: rooms.map(room => ({
                roomSid: room.sid,
                name: room.name,
                participants: room.numParticipants ?? 0,
            })),
        };
    }
}
