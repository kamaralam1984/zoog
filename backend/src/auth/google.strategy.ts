import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(config: ConfigService, private authService: AuthService) {
    super({
      clientID: config.get('GOOGLE_CLIENT_ID', 'REPLACE_ME'),
      clientSecret: config.get('GOOGLE_CLIENT_SECRET', 'REPLACE_ME'),
      callbackURL: config.get('GOOGLE_CALLBACK_URL', 'http://localhost:4000/auth/google/callback'),
      scope: ['email', 'profile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback) {
    const { emails, displayName, photos } = profile;
    const email = emails?.[0]?.value;
    const avatar = photos?.[0]?.value;
    const tokens = await this.authService.loginWithGoogle(email, displayName, avatar);
    done(null, tokens);
  }
}
