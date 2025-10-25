import { Injectable } from '@nestjs/common';
import { AccessToken, RoomServiceClient } from 'livekit-server-sdk';

@Injectable()
export class LivekitService {
    private readonly client: RoomServiceClient;

    constructor() {
        this.client = new RoomServiceClient(
            process.env.LIVEKIT_URL!,
            process.env.LIVEKIT_API_KEY!,
            process.env.LIVEKIT_API_SECRET!,
        )
    }

    createRoom(name: string, maxParticipants = 10) {
        return this.client.createRoom({ name, maxParticipants });
    }

    endRoom(name: string) {
        return this.client.deleteRoom(name);
    }

    listRooms() {
        return this.client.listRooms();
    }

    async generateToken(identity: string, room: string) {
        const token = new AccessToken(
            process.env.LIVEKIT_API_KEY!,
            process.env.LIVEKIT_API_SECRET!,
            { identity },
        );
        token.addGrant({
            roomJoin: true,
            room,
            canPublish: true,
            canSubscribe: true,
        });
        return token.toJwt();

    }

}
