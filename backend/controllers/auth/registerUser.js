const pool = require('../../config/db');

const registerUser = async(name,email,hashedPassword) =>{
    try{
        const newUser = await pool.query(
            'INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id,name,email', [name,email,hashedPassword]
        )
        return newUser.rows[0];
    } catch(err){
        console.error('Error registering user:', err);

        if (err.code === '23505') {
            throw new Error('Email already in use');
        }

        throw new Error('Database error');
    }
};

module.exports = {registerUser};