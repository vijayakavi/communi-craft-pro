import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CustomerBucket = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Customer Bucket</h1>
        <p className="text-muted-foreground">Manage and organize your customer groups</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Buckets</CardTitle>
          <CardDescription>View and manage your customer segmentation buckets</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Customer bucket management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerBucket;
