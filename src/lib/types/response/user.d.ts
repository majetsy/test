type LoginResponse = {
    success: boolean;
    token: string;
    isOnboarding: boolean;
    role: "USER" | "MANAGER";
    statusCode: number;
};
