import {z} from 'zod' ;

const loginSchema = z.object({
    name : z.string().trim().min(3,"Nama Minimal 3 Karakter"),
    password : z.string().min(8,"Password Minimal 8 Karakter")
})

export default loginSchema