import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-3">
      <Link href="/auth/signin">Sign in</Link>
      <br />
      <Link href="/dashboard">Dashboard</Link>
    </div>
  );
}
