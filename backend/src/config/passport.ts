import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { getRepository } from 'typeorm';
import { User } from '../entities/';
import { QueryResponse } from '../types/';
import { DEFAULT_ADMIN_PASS, ENV } from './env';

export const initPassport = () => {
  const userRepository = getRepository(User);

  /**
   * Check if the user exists in the database and if the passwords match with the one in it
   * @param email
   * @param password
   * @param done
   */
  const authenticateUser = async (email: string, password: string, done: any) => {
    /**
     * Only accept plain strings, and never the default password from the public repo
     */
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      (ENV === 'production' && password === DEFAULT_ADMIN_PASS)
    ) {
      return done(null, false);
    }

    const user: QueryResponse<User> = await userRepository.findOne({ where: { email } });

    if (!user || !user.isVerified || !(await user.validatePassword(password))) {
      return done(null, false);
    }

    return done(null, user);
  };

  passport.use(
    new LocalStrategy(
      {
        /**
         * Use email field rather than username
         */
        usernameField: 'email'
      },
      authenticateUser
    )
  );

  /**
   * Called when logging in, injects a cookie in the session
   */
  passport.serializeUser((user: User, done: any) => {
    if (!user) {
      done(null, false);
    } else {
      done(null, user.id);
    }
  });

  /**
   * Called when trying to access protected routes, verifies the cookie from the session
   */
  passport.deserializeUser(async (id: number, done: any) => {
    const user = await userRepository.findOne({ where: { id } });

    if (!user || !user.isVerified) {
      done(null, false);
    } else {
      done(null, user);
    }
  });
};
