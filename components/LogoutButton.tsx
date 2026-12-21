import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LogoutButton = () => {
  return (
    <a
      href="/auth/logout"
      className={cn(buttonVariants({ variant: "outline" }))}
    >
      Log out
    </a>
  );
};

export default LogoutButton;
