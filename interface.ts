interface  User {
    readonly dbId: number;
    email: string ;
    userId: number;
    googleId?: string;
    start(): string;
}

const hitesh: User = {
    dbId: 123,
    email: "@",
    userId: 1122,
    googleId: "123",
    start: ()=>{
        return "start"
    }
}












import {}