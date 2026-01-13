
import { cn } from "@/lib/utils";

const TopBar = () => {
  return (
    <div className="bg-emerald-600 text-white text-xs md:text-sm h-[30px] flex items-center justify-center">
      <div className="flex items-center">
        <p className={cn("font-sans", "font-bold tracking-wider uppercase flex items-center gap-2")}>
          <span className="block h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 animate-pulse"></span>
          Técnico Online
        </p>
      </div>
    </div>
  );
};

export default TopBar;
