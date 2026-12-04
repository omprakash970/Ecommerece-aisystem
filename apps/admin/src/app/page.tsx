"use client";

import { useState } from "react";

import {
    SignInButton,
    SignUpButton,
    UserButton,
    useAuth
} from "@clerk/nextjs";

export default function Home() {
    const {
        isLoaded,
        isSignedIn,
        getToken
    } = useAuth();

    const [result, setResult] = useState("");
    const [message, setMessage] = useState("");

    async function copyToken() {
        const token = await getToken();

        if (token) {
            await navigator.clipboard.writeText(token);
            setMessage("Session token copied!");
        }
    }

    async function testBackend() {
        try {
            const token = await getToken();

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            setResult(JSON.stringify(data, null, 2));

        } catch (error) {
            setResult(String(error));
        }
    }

    if (!isLoaded) {
        return <p>Loading...</p>;
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-4xl font-bold mb-6">
                CommerceAI Admin
            </h1>

            {!isSignedIn ? (
                <div className="flex gap-4">
                    <SignInButton mode="modal">
                        <button className="bg-blue-600 px-5 py-3 rounded-lg">
                            Sign In
                        </button>
                    </SignInButton>

                    <SignUpButton mode="modal">
                        <button className="bg-slate-700 px-5 py-3 rounded-lg">
                            Sign Up
                        </button>
                    </SignUpButton>
                </div>
            ) : (
                <div className="space-y-5">

                    <UserButton />

                    <div className="flex gap-4">
                        <button
                            onClick={copyToken}
                            className="bg-blue-600 px-5 py-3 rounded-lg"
                        >
                            Copy JWT
                        </button>

                        <button
                            onClick={testBackend}
                            className="bg-green-600 px-5 py-3 rounded-lg"
                        >
                            Test Backend
                        </button>
                    </div>

                    <p>{message}</p>

                    <pre className="bg-slate-900 p-5 rounded-lg overflow-auto">
                        {result}
                    </pre>

                </div>
            )}

        </main>
    );
}