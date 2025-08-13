import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const certifications = [
    {
      icon: 'Shield',
      title: 'SOC 2 Certified',
      description: 'Enterprise-grade security standards'
    },
    {
      icon: 'Lock',
      title: 'GDPR Compliant',
      description: 'Data privacy protection guaranteed'
    },
    {
      icon: 'Award',
      title: 'Government Approved',
      description: 'Trusted by 200+ municipalities'
    },
    {
      icon: 'Users',
      title: 'Professional Network',
      description: '10,000+ urban planning professionals'
    }
  ];

  return (
    <div className="mt-8 pt-8 border-t border-border">
      <div className="text-center mb-6">
        <h4 className="text-lg font-semibold text-foreground mb-2">Trusted by Government Agencies</h4>
        <p className="text-sm text-muted-foreground">
          Join thousands of urban planning professionals using our secure platform
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {certifications?.map((cert, index) => (
          <div key={index} className="text-center p-4 rounded-lg bg-muted/50">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name={cert?.icon} size={24} className="text-primary" />
            </div>
            <h5 className="font-medium text-foreground text-sm mb-1">{cert?.title}</h5>
            <p className="text-xs text-muted-foreground">{cert?.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          Your data is protected by industry-leading security measures and government compliance standards
        </p>
      </div>
    </div>
  );
};

export default TrustSignals;