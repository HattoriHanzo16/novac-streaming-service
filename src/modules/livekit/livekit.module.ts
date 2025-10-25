import { Module, Global } from '@nestjs/common';
import { LivekitService } from './livekit.service';

@Global() // makes it available app-wide without importing everywhere
@Module({
    providers: [LivekitService],
    exports: [LivekitService],
})
export class LivekitModule { }
