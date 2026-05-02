import { Briefcase, ShieldX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-destructive/5 p-4">
      <div className="w-full max-w-md text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-destructive/10 text-destructive mb-6">
          <ShieldX className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">
          Access Denied
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Your email is not authorized to use ApplyTrack. Please contact the
          administrator to get access.
        </p>
        <Link href="/auth/sign-in">
          <Button variant="outline" className="h-11 inline-flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Back to Sign In
          </Button>
        </Link>
      </div>
    </div>
  );
}
