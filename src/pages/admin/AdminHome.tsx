import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, Plane, Package, TrendingUp, Lock, Shield, BarChart3, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png"; // Logo import

export default function AdminHome() {
  const navigate = useNavigate();

  const stats = [
    {
      label: "Admin Modules",
      value: "5+",
      icon: LayoutDashboard,
    },
    {
      label: "Secure Access",
      value: "100%",
      icon: Shield,
    },
    {
      label: "Available",
      value: "24/7",
      icon: BarChart3,
    },
  ];

  const features = [
    {
      icon: Users,
      title: "Contact Management",
      description: "View and manage customer inquiries and contact submissions",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Plane,
      title: "Passport Scanner",
      description: "Review uploaded passports and verification data",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: TrendingUp,
      title: "Search Analytics",
      description: "Track user searches and travel preferences",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: Package,
      title: "Package Management",
      description: "Create and manage travel packages for popular routes",
      color: "text-[#FF7B7B]",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/30 to-red-50/20">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Logo + Header Section */}
        <div className="text-center mb-16">
          {/* Logo with elevated design */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-[#FF7B7B]/20 blur-2xl rounded-full"></div>
              <div className="relative bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
                <img
                  src={logo}
                  alt="RoamGenie Logo"
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#FF7B7B] to-orange-500 bg-clip-text text-transparent">
            RoamGenie Admin Portal
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Powerful admin dashboard for managing your AI Travel Planner platform
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="border-2 border-orange-100 bg-white/80 backdrop-blur hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="p-3 rounded-full bg-gradient-to-br from-[#FF7B7B] to-orange-400 mb-4">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-4xl font-bold text-[#FF7B7B] mb-2">{stat.value}</p>
                  <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
            Platform Features
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group border-2 border-slate-100 bg-white hover:border-[#FF7B7B]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${feature.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className={`h-7 w-7 ${feature.color}`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 text-slate-800">{feature.title}</CardTitle>
                      <CardDescription className="text-slate-600 leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Login Section */}
        <Card className="max-w-3xl mx-auto border-2 border-orange-100 bg-gradient-to-br from-white to-orange-50/30 shadow-xl">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FF7B7B] to-orange-400 shadow-lg">
                <Lock className="h-10 w-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl mb-3 text-slate-800">Ready to Get Started?</CardTitle>
            <CardDescription className="text-lg text-slate-600">
              Sign in to access the full admin dashboard and start managing your platform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pb-8">
            <Button
              className="w-full bg-gradient-to-r from-[#FF7B7B] to-orange-400 hover:from-[#FF6B6B] hover:to-orange-500 text-white text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] font-semibold"
              onClick={() => navigate("/admin/signin")}
            >
              <span className="mr-2">🔐</span>
              Access Admin Portal
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <div className="bg-slate-50 border-2 border-slate-200 p-6 rounded-xl">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-100">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 mb-1">Default Admin Credentials</p>
                  <p className="text-sm text-slate-600">Use these credentials for initial access</p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 p-4 rounded-lg">
                <div className="flex flex-col gap-2 font-mono text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Email:</span>
                    <span className="text-slate-800 font-semibold">admin@roamgenie.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Password:</span>
                    <span className="text-slate-800 font-semibold">Admin@123</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3 text-center">
                ⚠️ Please change default credentials after first login
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-slate-500">
            Secure, reliable, and built for performance
          </p>
        </div>
      </div>
    </div>
  );
}