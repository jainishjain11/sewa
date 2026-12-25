import {Prisma} from '@prisma/client';
export const money=(v:Prisma.Decimal|number|string)=>new Prisma.Decimal(v);
export const reference=()=>`SEWA-DEMO-${Date.now()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
