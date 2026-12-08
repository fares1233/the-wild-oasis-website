import { auth } from "@/public/_lib/auth";

export const metadata = {
  title: "Guest area",
};

export default async function page() {
  const session = await auth();
  console.log(session)
  const firstNAme = session.user.name.split(" ").at(0);

  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7 ">
      welcome, {firstNAme}
    </h2>
  );
}
