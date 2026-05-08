import prisma from "../lib/prisma.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    try {

        console.log("REQUEST KELDI")

        const {username, email, password} = req.body

        console.log(username, email)

        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{email}, {username}]
            }
        })

        console.log(existingUser)

        res.json({
            ok: true
        })

    } catch (error) {
        console.log(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
}

export const login = async (req, res) => {
    try {
        const {email, password} = req.body

        const user = await prisma.use.findUnique({
            where: {
                email
            }
        })

        if (!user) {
            return res.status(400).json({
                message: 'Invalid credentials'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid credentials'
            })
        }

        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '1d'})

        res.json({
            token, user: {
                id: user.id, username: user.username, email: user.email
            }
        })
    } catch (error) {
        console.log(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
}