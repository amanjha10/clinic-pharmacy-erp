import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const LoginButton = () => {
  return (
    <a href="/auth/login" className={cn(buttonVariants())}>
      Log in
    </a>
  );
};
