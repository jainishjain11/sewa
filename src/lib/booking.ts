import {BookingStatus, Prisma} from '@prisma/client';
export const transitions:Record<string,BookingStatus[]>={PENDING:['ACCEPTED','DECLINED','CANCELLED','EXPIRED'],ACCEPTED:['CONFIRMED','CANCELLED'],CONFIRMED:['IN_PROGRESS','CANCELLED','DISPUTED'],IN_PROGRESS:['COMPLETED','DISPUTED'],DISPUTED:['COMPLETED','CANCELLED'],DECLINED:[],CANCELLED:[],COMPLETED:[],EXPIRED:[]};
export function canTransition(from:BookingStatus,to:BookingStatus){return transitions[from]?.includes(to)??false}
export function amount(rate:Prisma.Decimal|number,hours:number){return new Prisma.Decimal(rate).mul(hours)}
