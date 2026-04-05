
import Link from "next/link";
import { Gamepad2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[url('https://picsum.photos/seed/kavisith-auth/1920/1080')] bg-cover bg-center">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-xl" />
      
      <div className="relative w-full max-w-md space-y-8 animate-fade-in">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <div className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 -rotate-3">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-headline font-bold mb-2">Join the Elite</h1>
            <p className="text-muted-foreground">Create your Kavisith account today</p>
          </div>

          <form className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label htmlFor="first-name">First Name</Label>
                 <Input id="first-name" placeholder="John" className="bg-background border-white/10 h-12" />
               </div>
               <div className="space-y-2">
                 <Label htmlFor="last-name">Last Name</Label>
                 <Input id="last-name" placeholder="Doe" className="bg-background border-white/10 h-12" />
               </div>
             </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="name@example.com" className="bg-background border-white/10 h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" className="bg-background border-white/10 h-12" />
            </div>
            
            <Button className="w-full bg-secondary hover:bg-secondary/90 text-white h-12 font-bold text-lg">
              Create Account
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-secondary font-bold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
