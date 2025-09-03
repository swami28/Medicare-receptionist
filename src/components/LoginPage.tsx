import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Shield, Clock, User, Fingerprint, CreditCard, Hash, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import hospitalHero from "@/assets/hospital-hero.jpg";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: "",
    email: "",
    password: "",
    department: "",
    shift: "",
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      // Here you would typically handle authentication
      console.log("Login attempted with:", formData);
    }, 2000);
  };

  const isFormValid = formData.employeeId && formData.email && formData.password && formData.department && formData.shift;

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
            <p className="text-blue-100 text-lg">Hospital Management System</p>
          </div>
          
          <img 
            src={hospitalHero} 
            alt="Hospital Management System" 
            className="rounded-lg shadow-medical mb-6"
          />
          
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Shield className="w-4 h-4" />
              <span>Secure & HIPAA Compliant</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Clock className="w-4 h-4" />
              <span>24/7 System Availability</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-soft">
        <Card className="w-full max-w-md shadow-soft border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-muted-foreground">System Online</span>
            </div>
            <CardTitle className="text-2xl text-primary">Receptionist Portal</CardTitle>
            <CardDescription>
              Access your hospital management dashboard
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="employeeId">Employee ID</Label>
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
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.name@hospital.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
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
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reception">Reception</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="opd">OPD</SelectItem>
                      <SelectItem value="ipd">IPD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shift">Shift</Label>
                  <Select value={formData.shift} onValueChange={(value) => setFormData({ ...formData, shift: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (6AM-2PM)</SelectItem>
                      <SelectItem value="evening">Evening (2PM-10PM)</SelectItem>
                      <SelectItem value="night">Night (10PM-6AM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={formData.rememberMe}
                  onCheckedChange={(checked) => setFormData({ ...formData, rememberMe: checked as boolean })}
                />
                <label htmlFor="remember" className="text-sm text-muted-foreground">
                  Remember me on this device (30 days)
                </label>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-medical hover:bg-primary-hover shadow-medical"
                disabled={!isFormValid || isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Logging in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Button variant="outline" size="sm" className="w-full">
                  <Fingerprint className="w-4 h-4 mr-2" />
                  Biometric
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Hash className="w-4 h-4 mr-2" />
                  Quick PIN
                </Button>
              </div>

              <div className="text-center space-y-2 pt-4">
                <div className="text-sm text-muted-foreground space-y-1">
                  <a href="#" className="hover:text-primary transition-colors block">
                    Forgot Password?
                  </a>
                  <a href="#" className="hover:text-primary transition-colors block">
                    Forgot Employee ID?
                  </a>
                </div>
                <div className="pt-4">
                  <p className="text-sm text-muted-foreground">
                    Need an account?{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/signup")}
                      className="text-primary hover:underline font-medium"
                    >
                      Register here
                    </button>
                  </p>
                </div>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t">
              <div className="text-center space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-center items-center space-x-4">
                  <span>IP: 192.168.1.100</span>
                  <span>•</span>
                  <span>Chrome 120.0</span>
                </div>
                <p>🔒 This is a secure hospital system - All activities are monitored</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;