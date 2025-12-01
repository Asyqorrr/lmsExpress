const userService = require("../services/user.service");
const { success, errors } = require("../utils/response");

module.exports = {
  getAllUsers: async (req, res) => {
    const users = await userService.getAllUsers();
    return success(res, users);
  },

  createUser: async (req, res) => {
    try {
        const {name, email, password} = req.body;

        const user = await userService.createUser({name, email, password});
    
        return res.status(200).json({
            status: "success",
            data: user
            });
    } catch (err) {
        return errors(res, err.message, 500); 
    }
  },

  getUserById: async (req, res) => {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    if (!user) return errors(res, "User not found", 404);
    return success(res, user);
  },
};
