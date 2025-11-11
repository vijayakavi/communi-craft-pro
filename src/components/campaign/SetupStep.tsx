import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CampaignFormData } from "@/pages/CreateCampaign";

type SetupStepProps = {
  formData: CampaignFormData;
  updateFormData: (data: Partial<CampaignFormData>) => void;
};

const SetupStep = ({ formData, updateFormData }: SetupStepProps) => {
  const updateVernacularName = (lang: string, value: string) => {
    updateFormData({
      vernacularName: { ...formData.vernacularName, [lang]: value },
    });
  };

  const updateVernacularDescription = (lang: string, value: string) => {
    updateFormData({
      vernacularDescription: { ...formData.vernacularDescription, [lang]: value },
    });
  };

  return (
    <div className="space-y-8">
      {/* Duration */}
      <div className="space-y-4">
        <div className="pb-2 border-b">
          <h3 className="text-lg font-semibold">Duration</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="startTime">Start Time</Label>
            <Input
              id="startTime"
              type="datetime-local"
              value={formData.startTime}
              onChange={(e) => updateFormData({ startTime: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endTime">End Time</Label>
            <Input
              id="endTime"
              type="datetime-local"
              value={formData.endTime}
              onChange={(e) => updateFormData({ endTime: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Reward Details */}
      <div className="space-y-4">
        <div className="pb-2 border-b">
          <h3 className="text-lg font-semibold">Reward Details</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="triggerEvent">Trigger Event</Label>
            <Input
              id="triggerEvent"
              placeholder="e.g., Purchase, Login"
              value={formData.triggerEvent}
              onChange={(e) => updateFormData({ triggerEvent: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Budget</Label>
            <Input
              id="budget"
              type="number"
              placeholder="Enter budget"
              value={formData.budget}
              onChange={(e) => updateFormData({ budget: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dailyLimit">Daily Limit</Label>
            <Input
              id="dailyLimit"
              type="number"
              placeholder="Enter daily limit"
              value={formData.dailyLimit}
              onChange={(e) => updateFormData({ dailyLimit: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="scratchCardRedeem">Scratch Card Redeem</Label>
            <Input
              id="scratchCardRedeem"
              placeholder="Enter value"
              value={formData.scratchCardRedeem}
              onChange={(e) => updateFormData({ scratchCardRedeem: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="expiryType">Expiry Type</Label>
            <Select
              value={formData.expiryType}
              onValueChange={(value) => updateFormData({ expiryType: value })}
            >
              <SelectTrigger id="expiryType">
                <SelectValue placeholder="Select expiry type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="days">Days</SelectItem>
                <SelectItem value="date">Specific Date</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="appRedirectPage">App Redirect Page</Label>
            <Input
              id="appRedirectPage"
              placeholder="e.g., /offers"
              value={formData.appRedirectPage}
              onChange={(e) => updateFormData({ appRedirectPage: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentCampaign">Parent Campaign</Label>
            <Input
              id="parentCampaign"
              placeholder="Enter parent campaign ID"
              value={formData.parentCampaign}
              onChange={(e) => updateFormData({ parentCampaign: e.target.value })}
            />
          </div>

          <div className="flex items-center space-x-2 pt-8">
            <Checkbox
              id="multipleOfferAllowed"
              checked={formData.multipleOfferAllowed}
              onCheckedChange={(checked) =>
                updateFormData({ multipleOfferAllowed: checked as boolean })
              }
            />
            <Label
              htmlFor="multipleOfferAllowed"
              className="text-sm font-normal cursor-pointer"
            >
              Allow Multiple Offers
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetupStep;
