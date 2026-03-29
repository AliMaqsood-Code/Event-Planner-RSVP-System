const pool = require('../../config/db');

const findUserByEmail = async(email)=>{
    const result = await pool.query('Select * from users where email = $1',[email]);
    if(result.rows.length === 0){
        return null;
    }
    return result.rows[0];
}

module.exports = {findUserByEmail};