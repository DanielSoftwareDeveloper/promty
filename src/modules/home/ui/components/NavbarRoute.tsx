import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
  name: string;
  path: string;
}

function NavbarRoute({ name, path }: Props) {
  const pathname = usePathname();

  return (
    <Link href={path} className={cn("", { "text-primary": path === pathname })}>
      {name}
    </Link>
  );
}
export default NavbarRoute;
