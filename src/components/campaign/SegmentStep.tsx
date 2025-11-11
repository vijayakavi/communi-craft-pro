import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CampaignFormData } from "@/pages/CreateCampaign";

type SegmentStepProps = {
  formData: CampaignFormData;
  updateFormData: (data: Partial<CampaignFormData>) => void;
};

const SegmentStep = ({ formData, updateFormData }: SegmentStepProps) => {
  return (
    <div className="space-y-8">
      {/* Base Details Section */}
      <div className="space-y-4">
        <div className="pb-2 border-b">
          <h3 className="text-lg font-semibold">Base Details</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="userType">User Type</Label>
            <Select
              value={formData.userType}
              onValueChange={(value) => updateFormData({ userType: value })}
            >
              <SelectTrigger id="userType">
                <SelectValue placeholder="Select user type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="new">New Users</SelectItem>
                <SelectItem value="active">Active Users</SelectItem>
                <SelectItem value="inactive">Inactive Users</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaignType">Campaign Type</Label>
            <Select
              value={formData.campaignType}
              onValueChange={(value) => updateFormData({ campaignType: value })}
            >
              <SelectTrigger id="campaignType">
                <SelectValue placeholder="Select campaign type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="promotional">Promotional</SelectItem>
                <SelectItem value="transactional">Transactional</SelectItem>
                <SelectItem value="engagement">Engagement</SelectItem>
                <SelectItem value="retention">Retention</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="toolId">Tool ID</Label>
            <Select
              value={formData.toolId}
              onValueChange={(value) => updateFormData({ toolId: value })}
            >
              <SelectTrigger id="toolId">
                <SelectValue placeholder="Select tool ID" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tool1">Tool 1</SelectItem>
                <SelectItem value="tool2">Tool 2</SelectItem>
                <SelectItem value="tool3">Tool 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaignName">Campaign Name</Label>
            <Input
              id="campaignName"
              placeholder="Enter campaign name"
              value={formData.campaignName}
              onChange={(e) => updateFormData({ campaignName: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="campaignDescription">Campaign Description</Label>
          <Textarea
            id="campaignDescription"
            placeholder="Describe your campaign..."
            rows={4}
            value={formData.campaignDescription}
            onChange={(e) => updateFormData({ campaignDescription: e.target.value })}
          />
        </div>
      </div>

      {/* Target Customers Section */}
      <div className="space-y-4">
        <div className="pb-2 border-b">
          <h3 className="text-lg font-semibold">Target Customers</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="segment">Segment</Label>
            <Select
              value={formData.segment}
              onValueChange={(value) => updateFormData({ segment: value })}
            >
              <SelectTrigger id="segment">
                <SelectValue placeholder="Select segment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high-value">High Value Customers</SelectItem>
                <SelectItem value="active">Active Users</SelectItem>
                <SelectItem value="new">New Signups</SelectItem>
                <SelectItem value="dormant">Dormant Users</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bucketGroup">Bucket Group</Label>
            <Input
              id="bucketGroup"
              placeholder="Enter bucket group"
              value={formData.bucketGroup}
              onChange={(e) => updateFormData({ bucketGroup: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SegmentStep;
