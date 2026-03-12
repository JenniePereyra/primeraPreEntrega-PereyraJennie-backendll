import UserDAO from "../dao/user.dao.js";

export default class UserRepository {

    constructor() {
        this.dao = new UserDAO();
    }

    getUsers() {
        return this.dao.getUsers();
    }

    getUserByEmail(email) {
        return this.dao.getUserByEmail(email);
    }

    createUser(user) {
        return this.dao.createUser(user);
    }

    deleteUser(id) {
        return this.dao.deleteUser(id);
    }

}