import bcrypt from 'bcrypt';

export function hashpassword(password) {
    const salt = bcrypt.genSaltSync(10)
    return bcrypt.hashSync(password, salt)
}
export function comaparePassword(PassWord, hash) {
    return bcrypt.compareSync(PassWord, hash)
}



export function hashpassword(pass){
    const salt = bcrypt.genSaltSync(10)
    return bcrypt.hashSync(pass,salt)
}
// export function comaparePassword(pass,hash){
//  return bcrypt.cs
// }