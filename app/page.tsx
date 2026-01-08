import { getSession } from "@/app/lib/auth";
import { getGrades } from "@/app/actions/grades";
import Tracker from "@/app/components/Tracker";

export default async function Page() {
  const session = await getSession();
  
  let initialGrades = {};
  let user = null;

  if (session) {
    user = { username: session.username };
    initialGrades = await getGrades();
  }

  return <Tracker initialGrades={initialGrades} user={user} />;
}
