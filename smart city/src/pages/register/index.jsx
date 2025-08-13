import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import PersonalInfoSection from './components/PersonalInfoSection';
import ProfessionalInfoSection from './components/ProfessionalInfoSection';
import PasswordSection from './components/PasswordSection';
import ComplianceSection from './components/ComplianceSection';
import TrustSignals from './components/TrustSignals';
import VerificationNotice from './components/VerificationNotice';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    organizationType: '',
    role: '',
    cityRegion: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToPrivacy: false,
    agreeToVerification: false,
    agreeToUpdates: false
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Personal Information Validation
    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    // Professional Information Validation
    if (!formData?.organization?.trim()) {
      newErrors.organization = 'Organization name is required';
    }

    if (!formData?.organizationType) {
      newErrors.organizationType = 'Please select an organization type';
    }

    if (!formData?.role) {
      newErrors.role = 'Please select your professional role';
    }

    if (!formData?.cityRegion?.trim()) {
      newErrors.cityRegion = 'City/Region is required';
    }

    // Password Validation
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Compliance Validation
    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service';
    }

    if (!formData?.agreeToPrivacy) {
      newErrors.agreeToPrivacy = 'You must agree to the Data Privacy Policy';
    }

    if (!formData?.agreeToVerification) {
      newErrors.agreeToVerification = 'You must consent to verification process';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user makes selection
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCheckboxChange = (name, checked) => {
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
    
    // Clear error when user checks required checkbox
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setShowSuccess(true);
      
      // Redirect to login after showing success message
      setTimeout(() => {
        navigate('/login', { 
          state: { 
            message: 'Registration successful! Please check your email for verification instructions.',
            email: formData?.email
          }
        });
      }, 3000);
      
    } catch (error) {
      console.error('Registration failed:', error);
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-card rounded-lg shadow-elevation-2 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={32} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Registration Successful!</h2>
            <p className="text-muted-foreground mb-4">
              Your account has been created successfully. Please check your email for verification instructions.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to login page...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/login" className="inline-flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Building2" size={24} color="white" />
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-foreground">Smart City Planner</div>
              <div className="text-sm text-muted-foreground">Urban Planning Platform</div>
            </div>
          </Link>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Your Account</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of urban planning professionals using our secure platform for data-driven city development
          </p>
        </div>

        {/* Main Form Container */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-lg shadow-elevation-2 overflow-hidden">
            <form onSubmit={handleSubmit} className="p-8">
              <VerificationNotice />
              
              {/* Two Column Layout for Desktop */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Personal Information */}
                <div>
                  <PersonalInfoSection
                    formData={formData}
                    errors={errors}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Right Column - Professional Information */}
                <div>
                  <ProfessionalInfoSection
                    formData={formData}
                    errors={errors}
                    onChange={handleInputChange}
                    onSelectChange={handleSelectChange}
                  />
                </div>
              </div>

              {/* Full Width Sections */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Password Section */}
                  <div>
                    <PasswordSection
                      formData={formData}
                      errors={errors}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Compliance Section */}
                  <div>
                    <ComplianceSection
                      formData={formData}
                      errors={errors}
                      onCheckboxChange={handleCheckboxChange}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 pt-8 border-t border-border">
                {errors?.submit && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm">{errors?.submit}</p>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:underline font-medium">
                      Sign in here
                    </Link>
                  </div>
                  
                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    loading={loading}
                    iconName="UserPlus"
                    iconPosition="left"
                    className="w-full sm:w-auto"
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </div>
              </div>
            </form>

            {/* Trust Signals */}
            <div className="px-8 pb-8">
              <TrustSignals />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            By creating an account, you agree to our secure handling of municipal data and professional verification requirements.
          </p>
          <p className="mt-2">
            © {new Date()?.getFullYear()} Smart City Planner. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;