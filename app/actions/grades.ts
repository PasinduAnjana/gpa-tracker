"use server";

import pool from "@/app/lib/db";
import { getSession } from "@/app/lib/auth";

export async function saveGrades(grades: Record<string, string>) {
  const session = await getSession();
  if (!session) return { error: "Not authenticated" };

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // We can do an upsert or delete-insert. Delete-insert is simpler for full sync.
    // However, if we want to be efficient, we can loop.
    // Let's simple delete all for user and re-insert. It's a small app.
    // Actually, maybe better to UPSERT.
    
    // Let's use INSERT ... ON CONFLICT
    for (const [code, grade] of Object.entries(grades)) {
        if (!grade) {
            // value is empty string, maybe remove it?
            await client.query("DELETE FROM user_grades WHERE user_id = $1 AND subject_code = $2", [session.userId, code]);
            continue;
        }

        await client.query(
            `INSERT INTO user_grades (user_id, subject_code, grade) 
             VALUES ($1, $2, $3) 
             ON CONFLICT (user_id, subject_code) 
             DO UPDATE SET grade = $3, updated_at = CURRENT_TIMESTAMP`,
            [session.userId, code, grade]
        );
    }
    
    await client.query("COMMIT");
    return { success: true };
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Failed to save grades:", err);
    return { error: "Failed to save grades" };
  } finally {
    client.release();
  }
}

export async function getGrades() {
  const session = await getSession();
  if (!session) return {};

  const client = await pool.connect();
  try {
    const res = await client.query("SELECT subject_code, grade FROM user_grades WHERE user_id = $1", [
      session.userId,
    ]);
    
    const grades: Record<string, string> = {};
    res.rows.forEach(row => {
        grades[row.subject_code] = row.grade;
    });
    return grades;
  } catch (err) {
    console.error("Failed to fetch grades:", err);
    return {};
  } finally {
    client.release();
  }
}
