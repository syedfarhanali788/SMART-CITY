import React from 'react';
import Input from '../../../components/ui/Input';

const PersonalInfoSection = ({ formData, errors, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Personal Information</h3>
        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData?.fullName}
            onChange={onChange}
            error={errors?.fullName}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData?.email}
            onChange={onChange}
            error={errors?.email}
            description="We'll use this for account verification"
            required
          />
          
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData?.phone}
            onChange={onChange}
            error={errors?.phone}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoSection;