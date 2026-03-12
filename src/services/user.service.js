import UserRepository from "../repositories/user.repository.js";

const userRepository = new UserRepository();

export const getUsers = () => {
    return userRepository.getUsers();
};

export const getUserByEmail = (email) => {
    return userRepository.getUserByEmail(email);
};

export const createUser = (user) => {
    return userRepository.createUser(user);
};

export const deleteUser = (id) => {
    return userRepository.deleteUser(id);
    };