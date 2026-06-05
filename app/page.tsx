import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>Saumil world

    <Link href='/about'>About</Link>
     <Link href='/auth/signin'>Sign In</Link>

     <Image src="/globe.svg" alt="Next.js Logo" width={180} height={37} />
    </>
  );
}
