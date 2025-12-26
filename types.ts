
export type CarType = '아이오닉' | '벤츠' | '트럭' | '카니발' | '소나타' | '스타렉스';

export interface Reservation {
  id: string;
  carName: CarType;
  userName: string;
  date: string; // YYYY-MM-DD
  startTime: number; // 0-23
  duration: number; // hours
}

export interface User {
  id: string;
  name: string;
}

export const USERS: string[] = ['송혜교', '박보검', '이순재', '전지현', '김민희', '이만기', '강호동'];
export const CARS: CarType[] = ['아이오닉', '벤츠', '트럭', '카니발', '소나타', '스타렉스'];
