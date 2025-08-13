import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Government Certified',
      description: 'SOC 2 Type II Compliant'
    },
    {
      icon: 'Lock',
      title: 'Data Privacy',
      description: 'GDPR & CCPA Compliant'
    },
    {
      icon: 'Award',
      title: 'Municipal Endorsed',
      description: 'Trusted by 500+ Cities'
    }
  ];

  return (
    <div className="mt-8">
      <div className="text-center mb-6">
        <p className="text-sm text-muted-foreground font-medium">Trusted & Secure Platform</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg border border-border/50"
          >
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-3">
              <Icon name={feature?.icon} size={20} className="text-accent" />
            </div>
            <h3 className="text-sm font-medium text-foreground mb-1">{feature?.title}</h3>
            <p className="text-xs text-muted-foreground">{feature?.description}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-6">
        <p className="text-xs text-muted-foreground">
          Your data is protected with enterprise-grade security measures
        </p>
      </div>
    </div>
  );
};

export default SecurityBadges;