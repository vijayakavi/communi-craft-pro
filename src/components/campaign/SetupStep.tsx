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
      {/* Vernacular Content */}
      {formData.campaignType && (
        <div className="space-y-4">
          <div className="pb-2 border-b">
            <h3 className="text-lg font-semibold">Vernacular Content</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Vernacular Name</Label>
              <Tabs defaultValue="en" className="w-full">
                <TabsList>
                  <TabsTrigger value="en">English</TabsTrigger>
                  <TabsTrigger value="hi">Hindi</TabsTrigger>
                  <TabsTrigger value="ta">Tamil</TabsTrigger>
                </TabsList>
                <TabsContent value="en" className="mt-4">
                  <Input
                    placeholder="Enter campaign name in English"
                    value={formData.vernacularName.en}
                    onChange={(e) => updateVernacularName("en", e.target.value)}
                  />
                </TabsContent>
                <TabsContent value="hi" className="mt-4">
                  <Input
                    placeholder="Enter campaign name in Hindi"
                    value={formData.vernacularName.hi}
                    onChange={(e) => updateVernacularName("hi", e.target.value)}
                  />
                </TabsContent>
                <TabsContent value="ta" className="mt-4">
                  <Input
                    placeholder="Enter campaign name in Tamil"
                    value={formData.vernacularName.ta}
                    onChange={(e) => updateVernacularName("ta", e.target.value)}
                  />
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-2">
              <Label>Vernacular Description</Label>
              <Tabs defaultValue="en" className="w-full">
                <TabsList>
                  <TabsTrigger value="en">English</TabsTrigger>
                  <TabsTrigger value="hi">Hindi</TabsTrigger>
                  <TabsTrigger value="ta">Tamil</TabsTrigger>
                </TabsList>
                <TabsContent value="en" className="mt-4">
                  <Textarea
                    placeholder="Enter description in English"
                    rows={3}
                    value={formData.vernacularDescription.en}
                    onChange={(e) => updateVernacularDescription("en", e.target.value)}
                  />
                </TabsContent>
                <TabsContent value="hi" className="mt-4">
                  <Textarea
                    placeholder="Enter description in Hindi"
                    rows={3}
                    value={formData.vernacularDescription.hi}
                    onChange={(e) => updateVernacularDescription("hi", e.target.value)}
                  />
                </TabsContent>
                <TabsContent value="ta" className="mt-4">
                  <Textarea
                    placeholder="Enter description in Tamil"
                    rows={3}
                    value={formData.vernacularDescription.ta}
                    onChange={(e) => updateVernacularDescription("ta", e.target.value)}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Settings */}
      <div className="space-y-4">
        <div className="pb-2 border-b">
          <h3 className="text-lg font-semibold">Campaign Settings</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="rewardType">Reward Type</Label>
            <Select
              value={formData.rewardType}
              onValueChange={(value) => updateFormData({ rewardType: value })}
            >
              <SelectTrigger id="rewardType">
                <SelectValue placeholder="Select reward type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="discount">Discount</SelectItem>
                <SelectItem value="cashback">Cashback</SelectItem>
                <SelectItem value="points">Points</SelectItem>
                <SelectItem value="freebie">Freebie</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaignDesign">Campaign Design</Label>
            <Select
              value={formData.campaignDesign}
              onValueChange={(value) => updateFormData({ campaignDesign: value })}
            >
              <SelectTrigger id="campaignDesign">
                <SelectValue placeholder="Select design" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="template1">Template 1</SelectItem>
                <SelectItem value="template2">Template 2</SelectItem>
                <SelectItem value="template3">Template 3</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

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
