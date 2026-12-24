import { cookies } from 'next/headers'; import { SignJWT, jwtVerify } from 'jose'; import bcrypt from 'bcryptjs'; import { prisma } from './prisma';
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || 'dev-secret-change-me');
export async function hashPassword(p:string){return bcrypt.hash(p,12)}
export async function verifyPassword(p:string,h:string){return bcrypt.compare(p,h)}
export async function signIn(id:string,role:string){const token=await new SignJWT({id,role}).setProtectedHeader({alg:'HS256'}).setExpirationTime('7d').sign(secret); (await cookies()).set('sewa_session',token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:604800,path:'/'})}
export async function currentUser(){const token=(await cookies()).get('sewa_session')?.value;if(!token)return null;try{const {payload}=await jwtVerify(token,secret);return prisma.user.findUnique({where:{id:String(payload.id)}})}catch{return null}}
