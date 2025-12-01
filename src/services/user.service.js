const pool = require("../config/db.config");
const { hashPassword} = require("../utils/password");

module.exports = {
    getAllUsers: async() => {
        const result = await pool.query("SELECT * FROM users");
        return result.rows;
    },

    createUser: async (payload) => {
        const { name, email, password} = payload;

        const hashed = await hashPassword(password);

        const query = await pool.query(
            "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *", 
            [name, email, hashed]
        );

        return query.rows[0];
    },
    
        getUserById: async(id) => {
            const query = await pool.query(
                "SELECT * FROM USERS WHERE ID = $1", [id]
            );

            return query.rows[0];
        },
};
