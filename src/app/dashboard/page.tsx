"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./DashboardPage.module.scss";

export interface User {
    name: {
        first: string;
        last: string;
    };
    email: string;
    phone: string;
}



export default function DashboardPage() {
    const [user, setUser] = useState<User|null>(null);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
            router.push("/auth");
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>به داشبورد خوش آمدید</h2>
            {user && <p className={styles.greeting}>سلام، {user.name.first}!</p>}
        </div>
    );
}
