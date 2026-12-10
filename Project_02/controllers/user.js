const User = require('../models/user')

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    res.setHeader("X-myName", "Pankaj Sah")      // Custom Header -> Always add x to the custom header
    // console.log(req.headers)
    return res.json(allDbUsers);
}

async function handleGetUserId(req, res) {
    const user = await User.findById(req.params.id)
    // const id = Number(req.params.id);
    // const user = users.find((user) => user.id === id);
    if(!user){
        return res.status(404).json({error: "USER NOT FOUND"})
    }
    return res.json(user);
}

async function handleUpdateUserById(req, res){
    //Edit with user id:   
    await User.findByIdAndUpdate(req.params.id, {last_name: "Changed"})     
    return res.json({status: "success"})
}

async function handleDeleteUserById(req, res){
    //Delete with user id:
    await User.findByIdAndDelete(req.params.id)
    return res.json({status: "success"})
}

async function handleCreateUserById(req, res){
    //TODO: Create new user
    const body = req.body;
    // console.log("Body", body);
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({message: "All fiels are required!"})
    }
    // users.push({...body, id: users.length + 1});
    // fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
    //     return res.status(202).json({
    //         status: "Success", 
    //         id: users.length
    //     })  
    // })


    const result = await User.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        job_title: body.job_title, 
    })
    console.log("result:", result);
    return res.status(201).json({msg: "success", id: result._id})
}

module.exports = {
    handleGetAllUsers,
    handleGetUserId,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateUserById
}