import { Module } from '@nestjs/common';
import { StreamingService } from './streaming.service';
import { StreamingController } from './streaming.controller';
import { LivekitModule } from '../livekit/livekit.module';

@Module({
    imports: [LivekitModule],
    providers: [StreamingService],
    controllers: [StreamingController],
})
export class StreamingModule { }