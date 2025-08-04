import User from "../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export async function createUser(req, res) {
  try {
    const hashedPassword = bcrypt.hashSync(req.body.password, 10);

    const user = new User({
      email: req.body.email,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      password: hashedPassword
    });

    await user.save();

    return res.json({ message: "User created successfully" });

  } catch (error) {
    console.error("Error creating user:", error);
    return res.status(500).json({ message: "Failed to create user" });
  }
}

export function loginUser(req, res) {
    try {
        User.findOne({ email: req.body.email })
            .then(user => {
                if (!user) {
                    return res.status(404).json({ message: "User not found" });
                }

                const isPasswordMatching = bcrypt.compareSync(req.body.password, user.password);
                if (isPasswordMatching) {
                    const token = jwt.sign(
                        {
                            email: user.email,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            role: user.role,
                            isBlock: user.isBlock,
                            isEmailVerified: user.isEmailVerified,
                        },
                        "jwt-secret"
                    );

                    return res.json({
                        message: "Login successful",
                        token: token
                    });
                } else {
                    return res.status(401).json({ message: "Invalid password" });
                }
            })
            .catch(error => {
                console.error("Database error:", error);
                res.status(500).json({ message: "Internal server error" });
            });
    } catch (error) {
        console.error("Unexpected error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export function isAdmin(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role != "admin"){
        return false
    }

    return true;
}

export function isCustomer(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role != "user"){
        return false
    }
    
    return true;
}