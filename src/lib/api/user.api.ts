import { call } from "../axios";


const API = {
    USER: {
        LOGIN: {
            url: "/api/v1/public/user/login",
            method: "POST",
        },
    }
}


export async function login({ token }: { token: string }) {
    return call({
        url: API.USER.LOGIN.url,
        method: API.USER.LOGIN.method,
        data: {
            token,
        },
    });
}