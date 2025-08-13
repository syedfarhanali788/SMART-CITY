import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProfessionalInfoSection = ({ formData, errors, onChange, onSelectChange }) => {
  const organizationTypes = [
    { value: 'municipal-government', label: 'Municipal Government' },
    { value: 'consulting-firm', label: 'Consulting Firm' },
    { value: 'academic-institution', label: 'Academic Institution' },
    { value: 'private-sector', label: 'Private Sector' },
    { value: 'non-profit', label: 'Non-Profit Organization' }
  ];

  const roles = [
    { value: 'urban-planner', label: 'Urban Planner' },
    { value: 'city-administrator', label: 'City Administrator' },
    { value: 'data-analyst', label: 'Data Analyst' },
    { value: 'policy-maker', label: 'Policy Maker' },
    { value: 'consultant', label: 'Consultant' },
    { value: 'researcher', label: 'Researcher' },
    { value: 'project-manager', label: 'Project Manager' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Professional Information</h3>
        <div className="space-y-4">
          <Input
            label="Organization Name"
            type="text"
            name="organization"
            placeholder="Enter your organization name"
            value={formData?.organization}
            onChange={onChange}
            error={errors?.organization}
            required
          />
          
          <Select
            label="Organization Type"
            options={organizationTypes}
            value={formData?.organizationType}
            onChange={(value) => onSelectChange('organizationType', value)}
            error={errors?.organizationType}
            placeholder="Select organization type"
            required
          />
          
          <Select
            label="Professional Role"
            options={roles}
            value={formData?.role}
            onChange={(value) => onSelectChange('role', value)}
            error={errors?.role}
            placeholder="Select your role"
            required
          />
          
          <Input
            label="City/Region"
            type="text"
            name="cityRegion"
            placeholder="Enter your city or region"
            value={formData?.cityRegion}
            onChange={onChange}
            error={errors?.cityRegion}
            description="Primary area of work or jurisdiction"
            required
          />
        </div>
      </div>
    </div>
  );
};

export default ProfessionalInfoSection;