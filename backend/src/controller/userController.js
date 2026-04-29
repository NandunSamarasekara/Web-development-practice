const User = require('../model/User');

exports.registerUser = async (req, res) => {
    try{
        const {firstName, lastName, DoB, phoneNumber, email, password} = req.body;

        const newUser = new User ({
            firstName,
            lastName,
            DoB,
            phoneNumber,
            email,
            password
        });

        const savedUser = await newUser.save();
        res.status(201).json({
            message: "User registration complete",
            orgId: savedUser.OrgId,
            user: savedUser
        });
    } catch (err) {
        res.status(400).json({error : err.message});
    }
}

exports.getUsers = async (req, res) => {
    try{
        const users = await User.find();
        res.status(200).json(users)
    } catch (err) {
        res.status(401).json({error : err.message});
    }
}