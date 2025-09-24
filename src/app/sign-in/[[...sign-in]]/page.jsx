import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex justify-center items-center h-screen bg-violet-500">
      <SignIn />
    </div>
  );
}
