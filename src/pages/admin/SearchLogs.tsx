import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Search, Filter } from "lucide-react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SearchLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [themeFilter, setThemeFilter] = useState<string>("all");
  const queryClient = useQueryClient();

  const { data: logs, isLoading } = useQuery({
    queryKey: ["search-logs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("search_logs")
        .select("*")
        .order("timestamp", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("search_logs").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["search-logs"] });
      toast.success("Search log deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete search log");
    },
  });

  const filteredLogs = logs?.filter((log) => {
    const matchesSearch = log.destination?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.departure_city?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTheme = themeFilter === "all" || log.theme === themeFilter;
    return matchesSearch && matchesTheme;
  });

  const themes = Array.from(new Set(logs?.map(l => l.theme).filter(Boolean))) as string[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Search Logs</h1>
        <p className="text-muted-foreground">View user search history and travel preferences</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by destination or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={themeFilter} onValueChange={setThemeFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Themes</SelectItem>
                {themes.map(theme => (
                  <SelectItem key={theme} value={theme}>{theme}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Badge variant="secondary">{filteredLogs?.length || 0} searches</Badge>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Destination</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Theme</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Travel Class</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs?.map((log) => (
                    <TableRow key={log.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{log.destination || "N/A"}</TableCell>
                      <TableCell>{log.departure_city || "N/A"}</TableCell>
                      <TableCell>{log.days || "N/A"}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{log.theme || "N/A"}</Badge>
                      </TableCell>
                      <TableCell>{log.budget_preference || "N/A"}</TableCell>
                      <TableCell>{log.travel_class || "N/A"}</TableCell>
                      <TableCell>
                        {new Date(log.timestamp).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteMutation.mutate(log.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
