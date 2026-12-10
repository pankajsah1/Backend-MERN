const express = require("express");

const router = express.Router();

const {
    handleGetAllUsers, 
    handleGetUserId, 
    handleUpdateUserById, 
    handleDeleteUserById,
    handleCreateUserById} = require('../controllers/user')

// ROUTES
// router.get('/', async(req, res) => {
//     const allDbUsers = await User.find({});
//     const html = `
//     <ul>
//       ${allDbUsers.map((user) => `<li>${user.first_name} - ${user.email}</li>`).join("")}
//     </ul>
//     `
//     return res.send(html);
// })

// REST API
router.route('/')
.get(handleGetAllUsers)
.post(handleCreateUserById)

router.route('/:id')
.get( handleGetUserId)
.patch(handleUpdateUserById)
.delete(handleDeleteUserById)

module.exports = router;