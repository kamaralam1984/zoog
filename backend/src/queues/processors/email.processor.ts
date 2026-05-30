import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';

@Processor('email')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  @Process('send')
  async handleSend(job: Job) {
    this.logger.log(`Sending email to: ${job.data.to} — subject: ${job.data.subject}`);
    // TODO: integrate nodemailer / SendGrid
  }
}
