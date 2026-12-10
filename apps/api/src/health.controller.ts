import { Controller, Get } from '@nestjs/common';
import { Public } from './common/auth';
import { PrismaService } from './prisma.service';
import { StorageService } from './documents/storage.service';
import { ScannerService } from './documents/scanner.service';

@Controller({ path: 'health', version: '1' })
export class HealthController {
  constructor(
    private db: PrismaService,
    private storage: StorageService,
    private scanner: ScannerService
  ) {}

  @Public()
  @Get()
  async health() {
    await this.db.$queryRaw`SELECT 1`;
    return {
      ok: true,
      storage: this.storage.driver,
      scanner: this.scanner.mode,
      uptimeSec: Math.round(process.uptime()),
      time: new Date().toISOString(),
    };
  }

  @Public()
  @Get('app/version')
  getAppVersion() {
    return {
      version: '1.2.2',
      versionCode: 5,
      buildDate: '2026-12-10',
      buildTime: 1796913000000,
      apkUrl: 'https://survey.miles2smile.org/m2s-field-survey.apk',
      apkSize: '6.95 MB',
      title: 'M2S Field Survey v1.2.2',
      releaseNotes: 'Updated server domain to survey.miles2smile.org with in-app update and sync fixes.',
      mandatory: false,
    };
  }
}
