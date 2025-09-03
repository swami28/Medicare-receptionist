import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Activity, Shield, Users, Clock } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Header */}
      <header className="bg-white shadow-soft border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-medical rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">MediCare HMS</h1>
                <p className="text-sm text-muted-foreground">Hospital Management System</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" onClick={() => navigate('/login')}>
                Sign In
              </Button>
              <Button variant="medical" onClick={() => navigate('/signup')}>
                Register
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-soft mb-8">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm text-muted-foreground">System Online & Ready</span>
          </div>
          
          <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
            Welcome to <span className="text-primary">MediCare</span><br />
            <span className="text-3xl text-muted-foreground">Receptionist Portal</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            A comprehensive hospital management system designed for receptionists to efficiently handle 
            patient registration, appointments, bed management, and administrative tasks.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" variant="medical" onClick={() => navigate('/login')} className="text-lg px-8 py-6">
              Access Portal
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/signup')} className="text-lg px-8 py-6">
              New User Registration
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white p-8 rounded-xl shadow-soft border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Secure Access</h3>
              <p className="text-muted-foreground">
                Multi-factor authentication and role-based access control for maximum security.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-soft border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Patient Management</h3>
              <p className="text-muted-foreground">
                Complete patient registration, appointment scheduling, and record management.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-soft border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">
                Round-the-clock system availability with comprehensive IT support.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Contact Support</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Email: helpdesk@hospital.com</p>
                <p>Phone: ext. 1234</p>
                <p>Available: 24/7</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">System Information</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Version: v2.0.1</p>
                <p>HIPAA Compliant</p>
                <p>ISO 27001 Certified</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Security Notice</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>🔒 All activities monitored</p>
                <p>🛡️ Data encrypted in transit</p>
                <p>📊 Audit logs maintained</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 MediCare Hospital Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
