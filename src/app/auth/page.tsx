"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginSchema } from "@/lib/validation";
import Input from "@/components/Input/Input";
import Button from "@/components/Button/Button";
import styles from "./AuthPage.module.scss";

import { ZodError } from "zod";

export default function AuthPage() {
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async () => {
        const result = loginSchema.safeParse({ phone });
        if (!result.success) {
            // const firstError = result.error.errors?.[0]?.message || "خطایی رخ داده است";
            const firstError = result.error.issues[0]?.message ?? result.error.message ?? "خطایی رخ داده است";
            setError(firstError);
            return;
        }

        const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
        const data = await res.json();
        localStorage.setItem("user", JSON.stringify(data.results[0]));
        router.push("/dashboard");
    };




    return (
        <div className={styles.container}>
            <h2>ورود</h2>
            <Input
                label="شماره موبایل"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={error}
                placeholder="مثلاً 09123456789"
            />
            <Button onClick={handleLogin}>ورود</Button>

        </div>
    );
}
