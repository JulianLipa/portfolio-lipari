import Image from "next/image";
import CheckIcon from "../atoms/CheckIcon";

export default function CopyToggleIcon({ copied }) {
  return (
    <span className="relative w-[15px] h-[15px] inline-block transition-transform duration-300 ease-in-out sm:group-hover:scale-105">
      <Image
        src="/icons/ui/copy.svg"
        alt=""
        aria-hidden="true"
        width={15}
        height={15}
        style={{ width: 15, height: 15 }}
        className={`copy-icon absolute inset-0 transition-all duration-300 ease-in-out ${
          copied ? "opacity-0 scale-75" : "opacity-100 scale-100"
        }`}
      />
      <CheckIcon
        className={`absolute inset-0 text-green-600 transition-all duration-300 ease-in-out ${
          copied ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      />
    </span>
  );
}
