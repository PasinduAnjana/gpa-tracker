"use server";

import pool from "@/app/lib/db";
import bcrypt from "bcryptjs";
import { loginUser, logoutUser } from "@/app/lib/auth";
import { redirect } from "next/navigation";

export async function register(prevState: any, formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required" };
  }

  const client = await pool.connect();
  try {
    // Check if user exists
    const checkRes = await client.query("SELECT id FROM users WHERE username = $1", [username]);
    if (checkRes.rows.length > 0) {
      return { error: "Username already exists" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const res = await client.query(
      "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id",
      [username, hashedPassword]
    );

    const user = res.rows[0];
    await loginUser(user.id, username);
  } catch (err: any) {
    console.error(err);
    return { error: "Failed to create account" };
  } finally {
    client.release();
  }

  redirect("/");
}

export async function login(prevState: any, formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const client = await pool.connect();
  try {
    const res = await client.query("SELECT id, password_hash FROM users WHERE username = $1", [
      username,
    ]);

    if (res.rows.length === 0) {
      return { error: "Invalid credentials" };
    }

    const user = res.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid) {
      return { error: "Invalid credentials" };
    }

    await loginUser(user.id, username);
  } catch (err: any) {
    console.error(err);
    return { error: "Login failed" };
  } finally {
    client.release();
  }

  redirect("/");
}

export async function logout() {
  await logoutUser();
  redirect("/login");
}
