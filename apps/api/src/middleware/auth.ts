import {NextFunction,Request,Response} from 'express';
import jwt from 'jsonwebtoken';
const secret=process.env.JWT_ACCESS_SECRET||'development-only-change-this-secret-please';
export type AuthUser={id:string;role:string};
declare global { namespace Express { interface Request { user?:AuthUser } } }
export function requireAuth(req:Request,res:Response,next:NextFunction){
 const header=req.headers.authorization;
 if(!header?.startsWith('Bearer ')) return res.status(401).json({error:'Authentication required'});
 try { req.user=jwt.verify(header.slice(7),secret) as AuthUser; next(); }
 catch { return res.status(401).json({error:'Invalid or expired session'}); }
}
export function requireRole(...roles:string[]){return (req:Request,res:Response,next:NextFunction)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({error:'Insufficient permissions'});next();};}
