import jwt from "jsonwebtoken";

const generateToken = (companyId) => {

    return jwt.sign(

        {
            companyId
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "1d"
        }

    );

};

export default generateToken;