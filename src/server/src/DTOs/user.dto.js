module.exports = class UserDTO {
    id;
    email;
    userName;
    role;

    constructor(model) {
        this.id = model.id
        this.email = model.email
        this.userName = model.user_name
        this.role = model.role
    }
}