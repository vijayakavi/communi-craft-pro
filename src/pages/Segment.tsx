import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { toast } from "@/hooks/use-toast";

interface SegmentFormData {
  name: string;
  description: string;
  tagGroup: string;
  userType: string;
  enableControlGroup: boolean;
  query: string;
}

const Segment = () => {
  const [status, setStatus] = useState<string>("");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<SegmentFormData>({
    defaultValues: {
      enableControlGroup: false,
    }
  });

  const enableControlGroup = watch("enableControlGroup");

  const onSubmit = (data: SegmentFormData) => {
    console.log("Segment data:", data);
    toast({
      title: "Segment Created",
      description: `Segment "${data.name}" has been created successfully.`,
    });
    reset();
    setIsDialogOpen(false);
  };

  const handleFetch = () => {
    console.log("Fetching segments with filters:", { status, dateFrom, dateTo });
    toast({
      title: "Fetching Segments",
      description: "Applying filters and fetching segments...",
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Segment</h1>
        <p className="text-muted-foreground">Create and manage customer segments for targeted campaigns</p>
      </div>

      {/* Filter Panel */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filter Segments</CardTitle>
          <CardDescription>Apply filters to find specific segments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Created Date From</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateFrom && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFrom ? format(dateFrom, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dateFrom}
                    onSelect={setDateFrom}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Created Date To</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateTo && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateTo ? format(dateTo, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dateTo}
                    onSelect={setDateTo}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Button onClick={handleFetch} className="w-full md:w-auto">
            Fetch
          </Button>
        </CardContent>
      </Card>

      {/* Create New Segment Button */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button size="lg" className="mb-6">
            Create New Segment
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Segment</DialogTitle>
            <DialogDescription>
              Define a new customer segment with specific criteria
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                {...register("name", { required: "Name is required" })}
                placeholder="Enter segment name"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Enter segment description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tagGroup">Tag Group</Label>
              <Select onValueChange={(value) => setValue("tagGroup", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select tag group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vip">VIP Customers</SelectItem>
                  <SelectItem value="regular">Regular Customers</SelectItem>
                  <SelectItem value="new">New Users</SelectItem>
                  <SelectItem value="churned">Churned Users</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="userType">User Type</Label>
              <Select onValueChange={(value) => setValue("userType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select user type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="free">Free</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="enableControlGroup"
                checked={enableControlGroup}
                onCheckedChange={(checked) => setValue("enableControlGroup", checked as boolean)}
              />
              <Label htmlFor="enableControlGroup" className="cursor-pointer">
                Enable Control Group
              </Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="query">Query</Label>
              <Textarea
                id="query"
                {...register("query")}
                placeholder="Enter query to define segment criteria"
                rows={4}
                className="font-mono text-sm"
              />
            </div>

            <Button type="submit" className="w-full">
              Create Segment
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Segments List Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Segments</CardTitle>
          <CardDescription>Your created segments will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">No segments found. Create your first segment to get started.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Segment;
