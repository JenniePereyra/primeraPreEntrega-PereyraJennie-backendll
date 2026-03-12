import User from "../models/User.js";

export default class UserDAO {

    async getUsers() {
        return await User.find();
    }

    async getUserByEmail(email) {
        return await User.findOne({ email });
    }

    async createUser(user) {
        return await User.create(user);
    }

    async deleteUser(id) {
        return await User.findByIdAndDelete(id);
    }

}