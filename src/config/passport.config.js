import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import User from "../models/User.js";

const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET
};

export const initializePassport = () => {

    passport.use(
        "jwt",
        new JwtStrategy(opts, async (jwt_payload, done) => {

            try {

                const user = await User.findById(jwt_payload.id);

                if (!user) {
                    return done(null, false);
                }

                return done(null, user);

            } catch (error) {

                return done(error, false);

            }

        })
    );

};