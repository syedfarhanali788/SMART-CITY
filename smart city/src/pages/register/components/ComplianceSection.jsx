import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';

const ComplianceSection = ({ formData, errors, onCheckboxChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Terms & Compliance</h3>
        <div className="space-y-4">
          <Checkbox
            label="I agree to the Terms of Service"
            description="By checking this box, you agree to our terms and conditions for municipal data access"
            checked={formData?.agreeToTerms}
            onChange={(e) => onCheckboxChange('agreeToTerms', e?.target?.checked)}
            error={errors?.agreeToTerms}
            required
          />
          
          <Checkbox
            label="I agree to the Data Privacy Policy"
            description="Consent to data processing in accordance with government privacy regulations"
            checked={formData?.agreeToPrivacy}
            onChange={(e) => onCheckboxChange('agreeToPrivacy', e?.target?.checked)}
            error={errors?.agreeToPrivacy}
            required
          />
          
          <Checkbox
            label="I consent to municipal data access verification"
            description="Allow verification of professional credentials for secure system access"
            checked={formData?.agreeToVerification}
            onChange={(e) => onCheckboxChange('agreeToVerification', e?.target?.checked)}
            error={errors?.agreeToVerification}
            required
          />
          
          <Checkbox
            label="Send me updates about new features and city planning insights"
            description="Optional: Receive newsletters and product updates (you can unsubscribe anytime)"
            checked={formData?.agreeToUpdates}
            onChange={(e) => onCheckboxChange('agreeToUpdates', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default ComplianceSection;