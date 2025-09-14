const db = require("../config/db")
class UserModel {
    
    
    // add user
    static async addUserModel(user){
       try {
        const { email, password } = user;
        const sql1 = "SELECT * FROM users WHERE email = ?"
        const [result] = await db.query (sql1, [email])

        // connexion
        if(result.length > 0){
           return {
            email: result[0].email,
            id: result[0].id,
            new: false
           }
        }
        

        // register user
        const sql = "INSERT INTO users(email, password) VALUES(?, ?)";
        const [result1] = await db.query(sql, [email, password])

        if(!result1) {
            throw new Error("Une erreur est survenue")
        }

        //return result1
        
        return {
            email: email,
            id: result1?.insertId,
            new: true
        }
       } catch (error) {
        console.log(error);
        
        throw error
       }
    }
}

module.exports = UserModel