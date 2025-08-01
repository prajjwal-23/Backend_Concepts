import { NextRequest, NextResponse } from "next/server";
import { signToken } from "@/lib/auth";
import { comparePasswords, hashPassword } from "@/lib/bcrypt";
import { REFRESH_TOKEN_EXPIRES_IN } from "@/lib/constants";

// Simulated user data
const dummyUser = {
  id: 1,
  email: 'user@example.com',
  password: '$2b$10$UzAtFiBuwonGYI2lfGH1lOGnbDgmN0LUZlOxaYQyHsfM/5GaM7GqC', // 'password123'
  name: 'Prajjwal Pandey'
};

export async function POST(request: NextRequest){
    const {email, password} = await request.json();

    if (!email || !password) {
        return NextResponse.json({error: "Email and password are required"}, {status: 400});
    }
    
    // const hashedPassword = await hashPassword(password)
    // console.log("Password hash>> ", hashedPassword)
    // Validate password
    const isPasswordValid = await comparePasswords(password, dummyUser.password);
    if (email !== dummyUser.email || !isPasswordValid) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const payload = { id: dummyUser.id, email: dummyUser.email, name: dummyUser.name };
    const refreshToken = signToken(payload); // same payload, longer expiry
    const jwtToken = signToken(payload); // 15min

    const response = NextResponse.json({ message: 'Login successful', token: jwtToken });

    response.cookies.set('token', jwtToken, {
        httpOnly: true,
        path: '/',
        maxAge: 15 * 60, // 15 minutes
        secure: true,
        sameSite: 'strict'
    });

    response.cookies.set('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        maxAge: 7 * 24 * 60 * 60, // 7 days
        sameSite: 'strict',
        path: '/api/auth/refresh', // only accessible by this route
    });
    return response;
} 