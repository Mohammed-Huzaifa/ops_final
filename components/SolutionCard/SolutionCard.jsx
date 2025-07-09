import Image from "next/image";
import Link from "next/link";

export default function SolutionCard({ solution }) {
  return (
    <div className="p-8 border bg-white shadow-lg rounded-[1rem] w-full h-full flex flex-col hover:translate-y-[-4px] hover:bg-[#dee9ec80] transition-all duration-300">
      <Image
        src={`https:${solution.fields.icon.fields.file.url}`}
        alt={solution.fields.heading}
        width={136}
        height={136}
        className="w-[68px] h-[68px] object-cover"
      />
      <p className="font-[300] text-[29px]">{solution.fields.heading}</p>
      <p className="mt-4">{solution.fields.description}</p>
      <Link
        href={solution.fields.url}
        className="group flex items-center gap-2 mt-24 ml-auto"
      >
        Learn more
        <Image
          src="/assets/images/arrow-right.png"
          alt="Arrow Right"
          width={24}
          height={24}
          className="group-hover:translate-x-1 transition-transform duration-300 w-[16px] h-[16px]"
        />
      </Link>
    </div>
  );
} 