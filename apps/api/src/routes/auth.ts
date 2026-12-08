import {Router} from 'express';
import {z} from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {prisma} from '../db';
const router=Router();
const secret=process.env.JWT_ACCESS_SECRET||'development-only-change-this-secret-please';
const registerSchema=z.object({name:z.string().min(2).max(100),email:z.string().email(),password:z.string().min(10).max(128)});
router.post('/register',async(req,res,next)=>{try{
 const data=registerSchema.parse(req.body); const email=data.email.toLowerCase();
 if(await prisma.user.findUnique({where:{email}})) return res.status(409).json({error:'An account with this email already exists'});
 const passwordHash=await bcrypt.hash(data.password,Number(process.env.BCRYPT_ROUNDS||12));
 const user=await prisma.user.create({data:{name:data.name,email,passwordHash}});
 return res.status(201).json({id:user.id,name:user.name,email:user.email,role:user.role});
}catch(e){next(e)}});
router.post('/login',async(req,res,next)=>{try{
 const data=z.object({email:z.string().email(),password:z.string().min(1)}).parse(req.body);
 const user=await prisma.user.findUnique({where:{email:data.email.toLowerCase()}});
 if(!user||!(await bcrypt.compare(data.password,user.passwordHash))) return res.status(401).json({error:'Invalid email or password'});
 const token=jwt.sign({id:user.id,role:user.role},secret,{expiresIn:process.env.JWT_ACCESS_TTL||'15m'});
 return res.json({accessToken:token,tokenType:'Bearer',expiresIn:process.env.JWT_ACCESS_TTL||'15m',user:{id:user.id,name:user.name,email:user.email,role:user.role}});
}catch(e){next(e)}});
export default router;
