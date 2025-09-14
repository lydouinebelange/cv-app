const userModel = require('../models/userModels')

module.exports = {
    
    getAll: (req, res) => {
        const users = userModel.getAll()
        res.json(users)
    },

    getSingleUser: (req, res) => {
        const id = req.params.id
        const users = userModel.getSingleUser()
        res.json({
            data: users,
            message: req?.params
        })
    },

    addUser: async (req, res) =>{
        try {
            const user = req.body;
            const addUserController = await userModel.addUserModel(user)

            if(!addUserController){
                res.status(400).json({message: "Une erreur est survenue"})
            }
                

            if(addUserController.new){
                res.status(201).json({message:"Inscription reussie", data: addUserController})
                return;
            }
            res.json({message:"connexion reussir", data: addUserController})

        } catch (error) {
            res.status(500).json({message: error.message})
        }
        
    }





}