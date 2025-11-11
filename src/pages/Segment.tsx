import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Segment = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Segment</h1>
        <p className="text-muted-foreground">Create and manage customer segments for targeted campaigns</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Segments</CardTitle>
          <CardDescription>Define specific customer groups based on behavior and attributes</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Segment management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Segment;
