import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Edit, Plus, ToggleLeft, ToggleRight } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Package {
  id: string;
  title: string;
  from_city: string;
  to_city: string;
  price: number;
  level: string;              // ⭐ NEW
  flight_details: string;
  cab_details: string;
  hotel_details: string;
  inclusions: string;
  exclusions: string;
  active: boolean;
  created_at: string;
}

export default function Packages() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const queryClient = useQueryClient();

  // -------------------------
  // FETCH PACKAGES
  // -------------------------
  const { data: packages, isLoading } = useQuery({
    queryKey: ["packages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Package[];
    },
  });

  // -------------------------
  // CREATE PACKAGE
  // -------------------------
  const createMutation = useMutation({
    mutationFn: async (pkg: any) => {
      const { error } = await supabase.from("packages").insert([pkg]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Package created successfully");
      setIsDialogOpen(false);
      setEditingPackage(null);
    },
    onError: () => {
      toast.error("Failed to create package");
    },
  });

  // -------------------------
  // UPDATE PACKAGE
  // -------------------------
  const updateMutation = useMutation({
    mutationFn: async ({ id, ...pkg }: Partial<Package> & { id: string }) => {
      const { error } = await supabase.from("packages").update(pkg).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Package updated successfully");
      setIsDialogOpen(false);
      setEditingPackage(null);
    },
    onError: () => {
      toast.error("Failed to update package");
    },
  });

  // -------------------------
  // DELETE PACKAGE
  // -------------------------
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("packages").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Package deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete package");
    },
  });

  // -------------------------
  // TOGGLE ACTIVE STATUS
  // -------------------------
  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      const { error } = await supabase.from("packages").update({ active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Package status updated");
    },
  });

  // -------------------------
  // CREATE OR UPDATE SUBMIT
  // -------------------------
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const pkg = {
      title: formData.get("title") as string,
      from_city: formData.get("from_city") as string,
      to_city: formData.get("to_city") as string,
      price: parseInt(formData.get("price") as string),
      flight_details: formData.get("flight_details") as string,
      cab_details: formData.get("cab_details") as string,
      hotel_details: formData.get("hotel_details") as string,
      inclusions: formData.get("inclusions") as string,
      exclusions: formData.get("exclusions") as string,
      level: formData.get("level") as string, // ⭐ NEW
      active: true,
    };

    if (editingPackage) {
      updateMutation.mutate({ ...pkg, id: editingPackage.id });
    } else {
      createMutation.mutate(pkg);
    }
  };

  // -------------------------
  // UI
  // -------------------------
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Package Management</h1>
          <p className="text-muted-foreground">Create and manage travel packages</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingPackage(null)}>
              <Plus className="h-4 w-4 mr-2" />
              New Package
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPackage ? "Edit Package" : "Create Package"}</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Package Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g., Delhi → Mumbai Premium Package"
                  defaultValue={editingPackage?.title}
                  required
                />
              </div>

              {/* Route + Level */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="from_city">From City</Label>
                  <Input id="from_city" name="from_city" defaultValue={editingPackage?.from_city} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to_city">To City</Label>
                  <Input id="to_city" name="to_city" defaultValue={editingPackage?.to_city} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level">Package Level</Label>
                  <select
                    id="level"
                    name="level"
                    defaultValue={editingPackage?.level || "standard"}
                    className="border rounded p-2 w-full"
                    required
                  >
                    <option value="basic">Basic</option>
                    <option value="standard">Standard</option>
                    <option value="premium">Premium</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input id="price" name="price" type="number" min="0" defaultValue={editingPackage?.price} required />
              </div>

              {/* Flight Details */}
              <div className="space-y-2">
                <Label htmlFor="flight_details">Flight Details</Label>
                <Textarea id="flight_details" name="flight_details" defaultValue={editingPackage?.flight_details} rows={2} />
              </div>

              {/* Cab */}
              <div className="space-y-2">
                <Label htmlFor="cab_details">Cab Details</Label>
                <Textarea id="cab_details" name="cab_details" defaultValue={editingPackage?.cab_details} rows={2} />
              </div>

              {/* Hotel */}
              <div className="space-y-2">
                <Label htmlFor="hotel_details">Hotel Details</Label>
                <Textarea id="hotel_details" name="hotel_details" defaultValue={editingPackage?.hotel_details} rows={2} />
              </div>

              {/* Inclusions */}
              <div className="space-y-2">
                <Label htmlFor="inclusions">Inclusions</Label>
                <Textarea id="inclusions" name="inclusions" defaultValue={editingPackage?.inclusions} rows={2} />
              </div>

              {/* Exclusions */}
              <div className="space-y-2">
                <Label htmlFor="exclusions">Exclusions</Label>
                <Textarea id="exclusions" name="exclusions" defaultValue={editingPackage?.exclusions} rows={2} />
              </div>

              {/* Submit */}
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingPackage ? "Update" : "Create"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Packages Table */}
      <Card>
        <CardHeader>
          <Badge variant="secondary">{packages?.length || 0} packages</Badge>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Package</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {packages?.map((pkg) => (
                    <TableRow key={pkg.id} className="hover:bg-muted/50">

                      <TableCell className="font-medium">{pkg.title}</TableCell>

                      <TableCell>
                        <Badge variant="outline">
                          {pkg.from_city} → {pkg.to_city}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">{pkg.level}</Badge>
                      </TableCell>

                      <TableCell className="font-semibold">
                        ₹{pkg.price.toLocaleString()}
                      </TableCell>

                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            toggleActiveMutation.mutate({
                              id: pkg.id,
                              active: !pkg.active,
                            })
                          }
                        >
                          {pkg.active ? (
                            <>
                              <ToggleRight className="h-5 w-5 text-success mr-1" />
                              <span className="text-success">Active</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="h-5 w-5 text-muted-foreground mr-1" />
                              <span className="text-muted-foreground">Inactive</span>
                            </>
                          )}
                        </Button>
                      </TableCell>

                      <TableCell>{new Date(pkg.created_at).toLocaleDateString()}</TableCell>

                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingPackage(pkg);
                              setIsDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4 text-primary" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteMutation.mutate(pkg.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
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

