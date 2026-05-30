import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger('Audit');

  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    const req = ctx.switchToHttp().getRequest();
    const { method, url, ip } = req;
    const user = req.user?.email || 'anonymous';
    const start = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const ms = Date.now() - start;
          const res = ctx.switchToHttp().getResponse();
          this.logger.log(`${method} ${url} ${res.statusCode} ${ms}ms — ${user} [${ip}]`);
        },
        error: (err) => {
          const ms = Date.now() - start;
          this.logger.warn(`${method} ${url} ${err.status || 500} ${ms}ms — ${user} [${ip}] ERR: ${err.message}`);
        },
      }),
    );
  }
}
