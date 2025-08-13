import React from 'react';
import Icon from '../../../components/AppIcon';

const VerificationNotice = () => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon name="Info" size={16} className="text-blue-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-blue-900 mb-2">Account Verification Process</h4>
          <div className="text-sm text-blue-800 space-y-2">
            <p>
              After registration, your account will undergo a verification process to ensure secure access to municipal data:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Email verification link will be sent to your registered email</li>
              <li>Professional credentials will be verified within 24-48 hours</li>
              <li>You'll receive confirmation once your account is approved</li>
              <li>Municipal administrators may contact you for additional verification</li>
            </ul>
            <p className="font-medium mt-3">
              This process ensures the security and integrity of sensitive urban planning data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationNotice;