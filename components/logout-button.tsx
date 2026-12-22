import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const LogoutButton = () => {
  return (
    <a
      href="/auth/logout"
      className={cn(buttonVariants({ variant: "outline" }))}
    >
      Log out
    </a>
  );
};
