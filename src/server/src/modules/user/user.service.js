const insertUser = require('../../repository/user/insertUser')
const selectUsers = require('../../repository/user/selectUsers')
const updateUser = require('../../repository/user/updateUser')
const deleteUser = require('../../repository/user/deleteUser')

const argon2 = require('argon2')
const { faker } = require('@faker-js/faker')
const UserDTO = require('../../DTOs/user.dto')

const createUser = async (userName, role) => {
    const [firstName, lastName] = userName.split(' ')
    const generatedEmail = faker.internet.email({ firstName: firstName, lastName: lastName });
    const customPassword = faker.internet.password({
        length: 12,
        memorable: false,
        pattern: /[A-Za-z0-9@#!^%-]/,
    });

    const hashPassword = await argon2.hash(customPassword, { type: argon2.argon2id })

    const userData = await insertUser(generatedEmail.toLowerCase(), userName, hashPassword, role)
    const userDTO = new UserDTO(userData)

    return {
        user: userDTO,
        dataForUser: {
            email: userDTO.email,
            customPassword
        }
    }
}

const getAll = async () => {
    const users = await selectUsers()

    const userDTOs = users.map(user => new UserDTO(user))
    return userDTOs
}

const update = async (id, userName, role) => {
    const userData = await updateUser(id, userName, role)
    if (!userData) {
        const err = new Error('user not found')
        err.status = 404
        throw err
    }

    const userDTO = new UserDTO(userData)

    return userDTO
}

const deleteService = async (id) => {
    if (!id) {
        const err = new Error('User ID is required')
        err.status = 400
        throw err
    }

    const deletedUser = await deleteUser(id)
    if (!deletedUser) {
        const err = new Error('User not found')
        err.status = 404
        throw err
    }

    return new UserDTO(deletedUser)
}

module.exports = {
    createUser,
    getAll,
    update,
    deleteService
}