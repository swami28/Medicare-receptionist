import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  ChevronLeft, 
  ChevronRight, 
  Upload, 
  Calendar as CalendarIcon,
  User,
  MapPin,
  Phone,
  Mail,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Activity
} from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import hospitalHero from "@/assets/hospital-hero.jpg";

const SignupPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    // Step 1 - Personal Information
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: undefined as Date | undefined,
    gender: "",
    phoneNumber: "",
    personalEmail: "",
    address: "",
    pincode: "",
    
    // Step 2 - Professional Details
    employeeId: "",
    department: "",
    designation: "",
    reportingManager: "",
    dateOfJoining: undefined as Date | undefined,
    experience: "",
    shiftPreference: "",
    
    // Step 3 - Account Setup
    officialEmail: "",
    password: "",
    confirmPassword: "",
    securityQuestion1: "",
    securityAnswer1: "",
    securityQuestion2: "",
    securityAnswer2: "",
    securityQuestion3: "",
    securityAnswer3: "",
    twoFactorAuth: "",
    acceptTerms: false,
    acceptPrivacy: false
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const getStrengthLabel = (strength: number) => {
    if (strength < 25) return "Very Weak";
    if (strength < 50) return "Weak";
    if (strength < 75) return "Good";
    return "Strong";
  };

  const getStrengthColor = (strength: number) => {
    if (strength < 25) return "bg-destructive";
    if (strength < 50) return "bg-yellow-500";
    if (strength < 75) return "bg-blue-500";
    return "bg-success";
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Registration data:", formData);
    // Handle registration logic here
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-primary">Personal Information</h3>
        <p className="text-sm text-muted-foreground">Please provide your personal details</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="middleName">Middle Name</Label>
          <Input
            id="middleName"
            value={formData.middleName}
            onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Date of Birth *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.dateOfBirth && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.dateOfBirth ? format(formData.dateOfBirth, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.dateOfBirth}
                onSelect={(date) => setFormData({ ...formData, dateOfBirth: date })}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="phoneNumber"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              className="pl-10"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="personalEmail">Personal Email *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="personalEmail"
              type="email"
              placeholder="personal@example.com"
              value={formData.personalEmail}
              onChange={(e) => setFormData({ ...formData, personalEmail: e.target.value })}
              className="pl-10"
              required
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Permanent Address *</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Textarea
            id="address"
            placeholder="Enter your full address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="pl-10 min-h-20"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pincode">Pincode *</Label>
        <Input
          id="pincode"
          placeholder="000000"
          value={formData.pincode}
          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
          maxLength={6}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="photo">Upload Photo (Passport Size) *</Label>
        <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
          <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
          <p className="text-xs text-muted-foreground">Max 500KB, JPG or PNG only</p>
          <Input type="file" className="hidden" accept=".jpg,.jpeg,.png" />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-primary">Professional Details</h3>
        <p className="text-sm text-muted-foreground">Your work-related information</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="employeeId">Employee ID *</Label>
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="employeeId"
              placeholder="EMP-00000"
              value={formData.employeeId}
              onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
              className="pl-10"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="department">Department *</Label>
          <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reception">Reception</SelectItem>
              <SelectItem value="emergency">Emergency</SelectItem>
              <SelectItem value="opd">OPD</SelectItem>
              <SelectItem value="ipd">IPD</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="designation">Designation *</Label>
          <Select value={formData.designation} onValueChange={(value) => setFormData({ ...formData, designation: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select designation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="junior">Junior Receptionist</SelectItem>
              <SelectItem value="senior">Senior Receptionist</SelectItem>
              <SelectItem value="chief">Chief Receptionist</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="reportingManager">Reporting Manager *</Label>
          <Input
            id="reportingManager"
            placeholder="Manager name"
            value={formData.reportingManager}
            onChange={(e) => setFormData({ ...formData, reportingManager: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Date of Joining *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.dateOfJoining && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.dateOfJoining ? format(formData.dateOfJoining, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.dateOfJoining}
                onSelect={(date) => setFormData({ ...formData, dateOfJoining: date })}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Experience (Years)</Label>
          <Input
            id="experience"
            type="number"
            placeholder="0"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            min="0"
            max="50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="shiftPreference">Shift Preference *</Label>
        <Select value={formData.shiftPreference} onValueChange={(value) => setFormData({ ...formData, shiftPreference: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select preferred shift" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="morning">Morning (6AM-2PM)</SelectItem>
            <SelectItem value="evening">Evening (2PM-10PM)</SelectItem>
            <SelectItem value="night">Night (10PM-6AM)</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label>Upload Documents</Label>
        <div className="grid grid-cols-1 gap-4">
          {[
            { label: "ID Proof (Aadhar/PAN/Passport)", required: true },
            { label: "Degree Certificate", required: true },
            { label: "Experience Certificate", required: false }
          ].map((doc, index) => (
            <div key={index} className="border-2 border-dashed border-muted rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{doc.label}</p>
                  {doc.required && <p className="text-xs text-destructive">* Required</p>}
                </div>
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-primary">Account Setup</h3>
        <p className="text-sm text-muted-foreground">Secure your account with strong credentials</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="officialEmail">Official Email *</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="officialEmail"
            type="email"
            placeholder="your.name@hospital.com"
            value={formData.officialEmail}
            onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
            className="pl-10"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Create Password *</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Minimum 8 characters"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {formData.password && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span>Password Strength:</span>
              <span className={cn(
                "font-medium",
                passwordStrength < 50 ? "text-destructive" : passwordStrength < 75 ? "text-yellow-600" : "text-success"
              )}>
                {getStrengthLabel(passwordStrength)}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={cn("h-2 rounded-full transition-all", getStrengthColor(passwordStrength))}
                style={{ width: `${passwordStrength}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password *</Label>
        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {formData.confirmPassword && (
          <div className="flex items-center space-x-2 text-xs">
            {formData.password === formData.confirmPassword ? (
              <>
                <CheckCircle className="w-3 h-3 text-success" />
                <span className="text-success">Passwords match</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3 text-destructive" />
                <span className="text-destructive">Passwords don't match</span>
              </>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Label>Security Questions (Select 3)</Label>
        {[1, 2, 3].map((num) => (
          <div key={num} className="space-y-2">
            <Select 
              value={formData[`securityQuestion${num}` as keyof typeof formData] as string} 
              onValueChange={(value) => setFormData({ ...formData, [`securityQuestion${num}`]: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select security question ${num}`} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pet">What was the name of your first pet?</SelectItem>
                <SelectItem value="school">What was the name of your first school?</SelectItem>
                <SelectItem value="city">In what city were you born?</SelectItem>
                <SelectItem value="friend">What is your best friend's name?</SelectItem>
                <SelectItem value="book">What is your favorite book?</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Your answer"
              value={formData[`securityAnswer${num}` as keyof typeof formData] as string}
              onChange={(e) => setFormData({ ...formData, [`securityAnswer${num}`]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <Label>Two-Factor Authentication *</Label>
        <Select value={formData.twoFactorAuth} onValueChange={(value) => setFormData({ ...formData, twoFactorAuth: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select 2FA method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sms">SMS</SelectItem>
            <SelectItem value="email">Email</SelectItem>
            <SelectItem value="app">Authenticator App</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4 pt-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="terms"
            checked={formData.acceptTerms}
            onCheckedChange={(checked) => setFormData({ ...formData, acceptTerms: checked as boolean })}
          />
          <label htmlFor="terms" className="text-sm">
            I accept the <a href="#" className="text-primary hover:underline">Terms and Conditions</a> *
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="privacy"
            checked={formData.acceptPrivacy}
            onCheckedChange={(checked) => setFormData({ ...formData, acceptPrivacy: checked as boolean })}
          />
          <label htmlFor="privacy" className="text-sm">
            I accept the <a href="#" className="text-primary hover:underline">Data Privacy Policy</a> *
          </label>
        </div>
      </div>
    </div>
  );

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.firstName && formData.lastName && formData.dateOfBirth && 
               formData.gender && formData.phoneNumber && formData.personalEmail && 
               formData.address && formData.pincode;
      case 2:
        return formData.employeeId && formData.department && formData.designation && 
               formData.reportingManager && formData.dateOfJoining && formData.shiftPreference;
      case 3:
        return formData.officialEmail && formData.password && formData.confirmPassword &&
               formData.password === formData.confirmPassword && formData.twoFactorAuth &&
               formData.acceptTerms && formData.acceptPrivacy;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-2/5 bg-gradient-medical items-center justify-center p-8">
        <div className="text-center text-white max-w-md">
          <div className="mb-8">
            <div className="w-20 h-20 bg-white rounded-xl mx-auto mb-6 flex items-center justify-center shadow-soft">
              <Activity className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">MediCare HMS</h1>
            <p className="text-blue-100 text-lg">Join Our Healthcare Team</p>
          </div>
          
          <img 
            src={hospitalHero} 
            alt="Hospital Management System" 
            className="rounded-lg shadow-medical mb-6"
          />
          
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Shield className="w-4 h-4" />
              <span>Secure Registration Process</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <User className="w-4 h-4" />
              <span>Professional Healthcare Portal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-soft">
        <Card className="w-full max-w-2xl shadow-soft border-0">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-primary">Create Account</CardTitle>
            <CardDescription>
              Register for the Receptionist Portal
            </CardDescription>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                {[1, 2, 3].map((step) => (
                  <div key={step} className={cn(
                    "flex items-center space-x-2",
                    step <= currentStep ? "text-primary" : "text-muted-foreground"
                  )}>
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                      step <= currentStep ? "bg-primary text-white" : "bg-muted"
                    )}>
                      {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                    </div>
                    <span className="hidden sm:inline text-sm">
                      {step === 1 ? "Personal" : step === 2 ? "Professional" : "Account"}
                    </span>
                  </div>
                ))}
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}

              <div className="flex justify-between pt-6 mt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    variant="medical"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={!isStepValid()}
                    variant="medical"
                  >
                    Create Account
                  </Button>
                )}
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="text-primary hover:underline font-medium"
                  >
                    Sign in here
                  </button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignupPage;