import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Shield, LayoutDashboard } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center mb-8">
            <div className="p-4 rounded-full bg-primary/10 animate-pulse">
              <Shield className="h-16 w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            RoamGenie Admin Portal
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Powerful admin dashboard for managing your AI Travel Planner platform
          </p>

          <div className="grid md:grid-cols-3 gap-6 my-12">
            <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <p className="text-muted-foreground">Admin Modules</p>
            </div>
            <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Secure Access</p>
            </div>
            <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">Available</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => navigate("/admin")}
              className="text-lg px-8 py-6 hover:scale-105 transition-transform"
            >
              <LayoutDashboard className="mr-2 h-5 w-5" />
              Access Admin Portal
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="mt-12 p-6 rounded-lg bg-muted/50 border max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-2">Default Admin Credentials</p>
            <p className="font-mono text-sm">admin@roamgenie.com</p>
            <p className="font-mono text-sm">Admin@123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
