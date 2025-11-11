import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SegmentStep from "@/components/campaign/SegmentStep";
import SetupStep from "@/components/campaign/SetupStep";
import CommunicationStep from "@/components/campaign/CommunicationStep";
import { Progress } from "@/components/ui/progress";

export type CampaignFormData = {
  // Step 1: Segment
  userType: string;
  campaignType: string;
  toolId: string;
  campaignName: string;
  campaignDescription: string;
  segment: string;
  bucketGroup: string;
  
  // Step 2: Setup
  vernacularName: Record<string, string>;
  vernacularDescription: Record<string, string>;
  rewardType: string;
  campaignDesign: string;
  startTime: string;
  endTime: string;
  triggerEvent: string;
  budget: string;
  dailyLimit: string;
  scratchCardRedeem: string;
  multipleOfferAllowed: boolean;
  expiryType: string;
  appRedirectPage: string;
  parentCampaign: string;
};

const CreateCampaign = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CampaignFormData>({
    userType: "",
    campaignType: "",
    toolId: "",
    campaignName: "",
    campaignDescription: "",
    segment: "",
    bucketGroup: "",
    vernacularName: { en: "", hi: "", ta: "" },
    vernacularDescription: { en: "", hi: "", ta: "" },
    rewardType: "",
    campaignDesign: "",
    startTime: "",
    endTime: "",
    triggerEvent: "",
    budget: "",
    dailyLimit: "",
    scratchCardRedeem: "",
    multipleOfferAllowed: false,
    expiryType: "",
    appRedirectPage: "",
    parentCampaign: "",
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (data: Partial<CampaignFormData>) => {
    setFormData({ ...formData, ...data });
  };

  const steps = [
    { number: 1, title: "Segment" },
    { number: 2, title: "Setup" },
    { number: 3, title: "Communication" },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Create Campaign</h1>
        <p className="text-muted-foreground">Set up your new notification campaign in 3 easy steps</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex items-center ${step.number !== totalSteps ? "flex-1" : ""}`}
            >
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold ${
                  currentStep >= step.number
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`ml-3 font-medium ${
                  currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
              {step.number !== totalSteps && (
                <div
                  className={`flex-1 h-1 mx-4 rounded ${
                    currentStep > step.number ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>Step {currentStep}: {steps[currentStep - 1].title}</CardTitle>
          <CardDescription>
            {currentStep === 1 && "Define your target audience and campaign basics"}
            {currentStep === 2 && "Configure campaign settings and rewards"}
            {currentStep === 3 && "Set up communication preferences"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <SegmentStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 2 && (
            <SetupStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && <CommunicationStep />}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentStep === totalSteps}
            >
              {currentStep === totalSteps ? "Submit" : "Next"}
              {currentStep !== totalSteps && <ChevronRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateCampaign;
