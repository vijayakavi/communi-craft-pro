import { Alert, AlertDescription } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

const CommunicationStep = () => {
  return (
    <div className="py-8">
      <Alert>
        <InfoIcon className="h-4 w-4" />
        <AlertDescription>
          This is the communication setup step. Future implementation will include options for:
          <ul className="list-disc list-inside mt-4 space-y-2">
            <li>Push notification settings</li>
            <li>Email template configuration</li>
            <li>SMS message customization</li>
            <li>In-app message design</li>
            <li>Communication timing and frequency</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default CommunicationStep;
