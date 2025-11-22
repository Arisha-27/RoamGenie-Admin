import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Plane, Search, Megaphone, Package, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const [contacts, passports, searches, campaigns, packages] = await Promise.all([
        supabase.from("contacts").select("id", { count: "exact", head: true }),
        supabase.from("passport_uploads").select("id", { count: "exact", head: true }),
        supabase.from("search_logs").select("id", { count: "exact", head: true }),
        supabase.from("campaigns").select("id", { count: "exact", head: true }),
        supabase.from("packages").select("id", { count: "exact", head: true }),
      ]);

      return {
        contacts: contacts.count || 0,
        passports: passports.count || 0,
        searches: searches.count || 0,
        campaigns: campaigns.count || 0,
        packages: packages.count || 0,
      };
    },
  });

  const statCards = [
    {
      title: "Total Contacts",
      value: stats?.contacts || 0,
      icon: Mail,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Passport Uploads",
      value: stats?.passports || 0,
      icon: Plane,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Search Logs",
      value: stats?.searches || 0,
      icon: Search,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "Active Campaigns",
      value: stats?.campaigns || 0,
      icon: Megaphone,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: "Travel Packages",
      value: stats?.packages || 0,
      icon: Package,
      color: "text-pink-500",
      bg: "bg-pink-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome to the RoamGenie Admin Portal</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                Total records
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <h3 className="font-semibold mb-2">Manage Campaigns</h3>
            <p className="text-sm text-muted-foreground">
              Create and edit promotional campaigns for travel themes
            </p>
          </div>
          <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <h3 className="font-semibold mb-2">Add Packages</h3>
            <p className="text-sm text-muted-foreground">
              Set up new travel packages with flight and hotel details
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
