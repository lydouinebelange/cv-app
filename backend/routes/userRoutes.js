const router = require('express').Router()
const userController = require('../controllers/userController')

router.get('/', userController.getAll)
router.get('/:id', userController.getSingleUser)
router.post('/user', userController.addUser)

module.exports = router