const bcryptjs = require("bcryptjs");

// In-memory database
let users = [];
let userIdCounter = 1;

class User {
  constructor(username, email, password, role = "user") {
    this._id = userIdCounter++;
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role; // 'user', 'admin', 'moderator'
    this.isActive = true;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.lastLogin = null;
  }

  async save() {
    // Hash password
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    users.push(this);
    return this;
  }

  async comparePassword(enteredPassword) {
    return await bcryptjs.compare(enteredPassword, this.password);
  }

  static async create(data) {
    const { username, email, password } = data;

    // Validation
    if (username.length < 3) {
      throw new Error("Username must be at least 3 characters");
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }
    if (!email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
      throw new Error("Please provide a valid email");
    }

    const user = new User(username, email, password);
    return await user.save();
  }

  static async findOne(query) {
    if (query.email) {
      return users.find((u) => u.email === query.email);
    }
    if (query.$or) {
      return users.find(
        (u) => u.email === query.$or[0].email || u.username === query.$or[1].username
      );
    }
    if (query._id) {
      return users.find((u) => u._id === query._id);
    }
    return null;
  }

  static async findById(id) {
    return users.find((u) => u._id === id);
  }

  static async findAll() {
    return users;
  }

  static async updateRole(userId, newRole) {
    const user = users.find((u) => u._id === userId);
    if (user) {
      user.role = newRole;
      user.updatedAt = new Date();
      return true;
    }
    return false;
  }

  toJSON() {
    const { password, ...rest } = this;
    return rest;
  }
}

module.exports = User;
