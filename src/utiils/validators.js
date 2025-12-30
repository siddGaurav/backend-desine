import { body, validationResult } from "express-validator"

export const Validate = {
    signUpValidate() {
        const validateUserFeiled = [
            body("name").escape().trim().notEmpty()
                .matches(/^[a-zA-Z ]{3,16}$/).withMessage("User must be have 3-16 charector"),
            body("email").isEmail()
                .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
                .withMessage("Email is invalid"),
            body("password")
                .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/)
                .withMessage("Password must be at least 8 characters, with uppercase, lowercase, number, and special character"),
            (req, res, next) => {
                const errors = validationResult(req);
                if (!errors.isEmpty()) {
                    return res.status(400).json({ errors: errors.array() });
                }
                next();
            }
        ];
        return validateUserFeiled;
    },


    signinpValidate() {
        const validateUserFeiled = [
            body("email").isEmail()
                .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
                .withMessage("Email is invalid"),
            body("password")
                .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/)
                .withMessage("Password must be at least 8 characters, with uppercase, lowercase, number, and special character"),
            (req, res, next) => {
                const errors = validationResult(req);
                if (!errors.isEmpty()) {
                    return res.status(400).json({ errors: errors.array() });
                }
                next();
            }
        ];
        return validateUserFeiled;
    }
}