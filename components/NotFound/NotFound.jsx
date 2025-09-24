import Link from "next/link";

export default function NotFound({}) {
  return (
    <div className="h-[600px] w-full flex flex-col items-center justify-center">
      <h1 className="md:text-[48px] text-[28px] font-bold text-center max-md:max-w-[350px] md:max-w-[650px] leading-tight mb-4">
        The page you are looking for does not exist.
      </h1>
      <Link href="/" className="text-[16px] font-[300] underline [font-family:'Test_Söhne',sans-serif]">Return to home</Link>
    </div>
  );
}
