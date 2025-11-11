import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ViewCampaign = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">View Campaign</h1>
        <p className="text-muted-foreground">Monitor and manage your existing campaigns</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Campaigns</CardTitle>
          <CardDescription>View and manage all your active and past campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Campaign listing and management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ViewCampaign;
