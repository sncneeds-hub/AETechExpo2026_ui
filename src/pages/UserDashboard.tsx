import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  LogOut,
  Store,
  Award,
  GraduationCap,
  Crown,
  Loader2
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { apiService } from '@/services/api';

interface StallBooking {
  id: string;
  organization: string;
  stallType: string;
  stallSize: string;
  paymentStatus: string;
  paymentAmount?: number;
  adminApprovalStatus: string;
  salesStatus: string;
  assignedStallNumber?: string;
  salesContact?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle
};

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  approved: 'bg-green-100 text-green-800 border-green-200',
  rejected: 'bg-red-100 text-red-800 border-red-200'
};

const interestIcons = {
  'vendor-stall': Store,
  'award': Award,
  'academic-showcase': GraduationCap,
  'vip-visitor-pass': Crown
};

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stallBookings, setStallBookings] = useState<StallBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMyBookings = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch from MongoDB via Express API
      const response = await apiService.getMyStallBookings();
      if (response.success && response.data) {
        // Transform MongoDB data to match StallBooking interface
        const transformedData = response.data.map((item: any) => ({
          id: item._id || item.id,
          organization: item.organization,
          stallType: item.stallType,
          stallSize: item.stallSize,
          paymentStatus: item.paymentStatus,
          paymentAmount: item.paymentAmount,
          adminApprovalStatus: item.adminApprovalStatus,
          salesStatus: item.salesStatus,
          assignedStallNumber: item.assignedStallNumber,
          salesContact: item.salesContact,
          adminNotes: item.adminNotes,
          createdAt: item.createdAt || item.bookedAt || new Date().toISOString(),
          updatedAt: item.updatedAt || new Date().toISOString()
        }));
        setStallBookings(transformedData);
      } else {
        setStallBookings([]);
      }
    } catch (error) {
      console.error('Error fetching bookings from MongoDB:', error);
      toast.error('Failed to load your bookings');
      setStallBookings([]);
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchMyBookings();
  }, [user, navigate, fetchMyBookings]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const getStatusBadge = (status: string) => {
    const Icon = statusIcons[status as keyof typeof statusIcons] || Clock;
    const colorClass = statusColors[status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800';
    
    return (
      <Badge variant="outline" className={colorClass}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-white">AE</span>
              </div>
              <div>
                <h1 className="text-lg font-bold gradient-text">AE Tech Expo 2026</h1>
                <p className="text-xs text-muted-foreground">My Dashboard</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Welcome Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Welcome, {user?.displayName || 'User'}!</CardTitle>
                <CardDescription className="mt-2">
                  Track your registrations and stall bookings for AE Tech Expo 2026
                </CardDescription>
              </div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium">{user?.email}</p>
                </div>
              </div>
              {user?.metadata?.phone && (
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium">{user.metadata.phone}</p>
                  </div>
                </div>
              )}
              {user?.metadata?.organization && (
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Organization</p>
                    <p className="text-sm font-medium">{user.metadata.organization}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stall Bookings */}
        <Card>
          <CardHeader>
            <CardTitle>My Stall Bookings</CardTitle>
            <CardDescription>
              View the status of your vendor and academic showcase stall applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            {stallBookings.length === 0 ? (
              <div className="text-center py-12">
                <Store className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-1">No Stall Bookings</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  You haven't applied for any stalls yet
                </p>
                <Button onClick={() => navigate('/sales/dashboard')} size="sm">
                  Contact Sales Team
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {stallBookings.map((booking) => (
                  <Card key={booking.id} className="border-2">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{booking.organization}</CardTitle>
                          <CardDescription>
                            {booking.stallType} • {booking.stallSize}
                          </CardDescription>
                        </div>
                        <div className="text-right space-y-1">
                          {getStatusBadge(booking.salesStatus)}
                          {getStatusBadge(booking.adminApprovalStatus)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Payment Status</p>
                          <p className="text-sm font-medium">
                            {booking.paymentStatus === 'completed' ? (
                              <Badge className="bg-blue-100 text-blue-800">
                                Paid - ₹{booking.paymentAmount?.toLocaleString()}
                              </Badge>
                            ) : (
                              <Badge className="bg-orange-100 text-orange-800">Pending</Badge>
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Sales Status</p>
                          <p className="text-sm font-medium capitalize">{booking.salesStatus}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Admin Approval</p>
                          <p className="text-sm font-medium capitalize">{booking.adminApprovalStatus}</p>
                        </div>
                        {booking.assignedStallNumber && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Stall Number</p>
                            <p className="text-lg font-bold text-primary">{booking.assignedStallNumber}</p>
                          </div>
                        )}
                      </div>
                      {booking.salesContact && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-xs text-blue-600 font-medium mb-1">Sales Contact</p>
                          <p className="text-sm text-blue-800">{booking.salesContact}</p>
                        </div>
                      )}
                      {booking.adminNotes && (
                        <div className="mt-3 p-3 bg-muted rounded-lg">
                          <p className="text-xs text-muted-foreground font-medium mb-1">Notes</p>
                          <p className="text-sm">{booking.adminNotes}</p>
                        </div>
                      )}
                      <div className="mt-3 flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        Applied on {new Date(booking.createdAt).toLocaleDateString()} • 
                        Last updated {new Date(booking.updatedAt).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Event Information */}
        <Card>
          <CardHeader>
            <CardTitle>Event Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">January 9-11, 2026</p>
                  <p className="text-xs text-muted-foreground">9:00 AM - 6:00 PM daily</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Store className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Maharaja Ground, Mysore</p>
                  <p className="text-xs text-muted-foreground">Main exhibition venue</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
