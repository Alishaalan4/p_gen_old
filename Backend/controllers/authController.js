import validator from 'validator'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../Models/user.js'
export async function RegisterUser(req, res) {
    let { name, email, password, role, phone, address } = req.body
    try {
        if (!name.trim() || !email.trim() || !password.trim() || !role.trim() || !phone.trim() || !address.trim()) {
            return res.status(400).json({ error: 'All Fields are Required' })
        }
        name = email.trim()
        email = email.trim()
        password = password.trim()
        const hashedPassword = await bcrypt.hash(password, 10)
        role = role.trim()
        phone = phone.trim()
        address = address.trim()

        if (!validator.isEmail(email)) {
            return res.status(400).json({ err: 'Invalid Email Format' })
        }

        // check existing user 
        const existingUser = await User.findOne({ email: req.body.email })
        if (existingUser) {
            return res.status(400).json({ err: 'User Already Exists' })
        }

        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword,
            role: role,
            phone: phone,
            address: address
        })

        await newUser.save()
        res.status(200).json({
            msg: 'User Created',
            Info: { name, email, role, phone, address }
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: 'Server Error' })
    }
}


export async function LoginUser(req, res) {
    try {
        let { email, password } = req.body
        if (!email.trim() || !password.trim()) {
            return res.status(400).json({ error: 'All fields are required' })
        }
        email = email.trim()
        password = password.trim()

        // check if user is found or not
        const checkUser = await User.findOne({ email })

        if (!checkUser) {
            return res.status(400).json({ err: 'Invalid Credentials' })
        }

        const isMatch = await bcrypt.compare(password, checkUser.password)

        if (!isMatch) {
            return res.status(400).json({ err: 'Invalid Credentials' })
        }

        // after success login, give token to access 
        const token = jwt.sign(
            { id: checkUser._id, email: checkUser.email, tokenVersion: checkUser.tokenVersion },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        )

        res.status(200).json({
            msg: 'login Success',
            Token: token,
            User: { id: checkUser._id, name: checkUser.name, email: checkUser.email }
        })


    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: 'Server Error' })
    }
}



export async function LogOut(req, res) {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.tokenVersion += 1;
        await user.save();

        return res.json({ message: "Logged out. Token invalidated." });
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Logout failed" });
    }
}
