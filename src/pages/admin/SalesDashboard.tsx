import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Store, 
  Search,
  Download,
  MoreVertical,
  Mail,
  Phone,
  Loader2,
  LogOut,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  DollarSign,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Label } from '@/components/ui/label';

interface StallBooking {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  stallType: string;
  stallSize: string;
  requestedLocation?: string;
  specialRequirements?: string;
  paymentStatus: string;
  paymentAmount?: number;
  paymentReceiptUrl?: string;
  paymentTransactionId?: string;
  adminApprovalStatus: string;
  assignedStallNumber?: string;
  assignedBy?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export default function SalesDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<StallBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<StallBooking | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isApprovalDialogOpen, setIsApprovalDialogOpen] = useState(false);
  const [stallNumber, setStallNumber] = useState('');
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      // Fetch from MongoDB via Express API
      const response = await apiService.getAllStallBookings();
      if (response.success && response.data) {
        // Transform MongoDB data to match interface
        const transformedData = response.data.map((item: any) => ({
          id: item._id || item.id,
          userId: item.userId,
          name: item.name,
          email: item.email,
          phone: item.phone,
          organization: item.organization,
          stallType: item.stallType,
          stallSize: item.stallSize,
          requestedLocation: item.requestedLocation,
          specialRequirements: item.specialRequirements,
          paymentStatus: item.paymentStatus,
          paymentAmount: item.paymentAmount,
          paymentReceiptUrl: item.paymentReceiptUrl,
          paymentTransactionId: item.paymentTransactionId,
          adminApprovalStatus: item.adminApprovalStatus,
          assignedStallNumber: item.stallNumber,
          assignedBy: item.assignedBy,
          adminNotes: item.adminNotes,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt
        }));
        setBookings(transformedData);
      } else {
        setBookings([]);
      }
    } catch (error: any) {
      console.error('Error fetching bookings from MongoDB:', error);
      toast.error('Failed to load stall bookings from database');
      setBookings([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setIsDetailDialogOpen(true);
  };

  const handleApprove = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setStallNumber(booking.assignedStallNumber || '');
    setAdminNotes(booking.adminNotes || '');
    setIsApprovalDialogOpen(true);
  };

  const confirmApproval = async () => {
    if (!selectedBooking || !stallNumber.trim()) {
      toast.error('Please enter a stall number');
      return;
    }

    try {
      // Update via MongoDB API
      await apiService.updateStallBooking(selectedBooking.id, {
        adminApprovalStatus: 'approved',
        stallNumber: stallNumber.trim(),
        adminNotes: adminNotes.trim()
      });

      // Optimistically update UI
      setBookings(bookings.map(b => 
        b.id === selectedBooking.id 
          ? { 
              ...b, 
              adminApprovalStatus: 'approved',
              assignedStallNumber: stallNumber.trim(),
              assignedBy: user?.email || 'admin',
              adminNotes: adminNotes.trim(),
              updatedAt: new Date().toISOString()
            }
          : b
      ));

      // Email notification is sent server-side automatically
      setStallNumber('');
      setAdminNotes('');
    } catch (error) {
      console.error('Error approving booking:', error);
      toast.error('Failed to approve booking');
    }
  };

  const handleReject = async (booking: StallBooking) => {
    if (!confirm('Are you sure you want to reject this booking?')) return;

    try {
      // Update via MongoDB API
      await apiService.updateStallBooking(booking.id, {
        adminApprovalStatus: 'rejected'
      });

      // Optimistically update UI
      setBookings(bookings.map(b => 
        b.id === booking.id 
          ? { ...b, adminApprovalStatus: 'rejected', updatedAt: new Date().toISOString() }
          : b
      ));

      // Email notification is sent server-side automatically
      toast.success('Stall booking rejected and notification sent');
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 28px;">AE Tech Expo 2026</h1>
                <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">January 9-11, 2026 • Maharaja Ground, Mysore</p>
              </div>
              
              <div style="padding: 40px 30px;">
                <div style="background: #fef2f2; border-left: 4px solid #ef4444; padding: 16px; margin-bottom: 30px; border-radius: 4px;">
                  <h2 style="color: #991b1b; margin: 0 0 8px; font-size: 20px;">Stall Booking Status Update</h2>
                  <p style="color: #dc2626; margin: 0; font-size: 14px;">We regret to inform you that your stall booking could not be approved at this time.</p>
                </div>

                <div style="margin-bottom: 30px;">
                  <h3 style="color: #1f2937; font-size: 18px; margin: 0 0 16px;">Booking Details</h3>
                  
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">Exhibitor Name</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #1f2937; font-size: 14px; font-weight: 600; text-align: right;">${booking.name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">Organization</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #1f2937; font-size: 14px; font-weight: 600; text-align: right;">${booking.organization}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">Stall Type</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #1f2937; font-size: 14px; font-weight: 600; text-align: right;">${booking.stallType}</td>
                    </tr>
                    <tr>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">Stall Size</td>
                      <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #1f2937; font-size: 14px; font-weight: 600; text-align: right;">${booking.stallSize}</td>
                    </tr>
                  </table>
                </div>

                <div style="background: #eff6ff; border: 1px solid #bfdbfe; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
                  <h3 style="color: #1e40af; font-size: 16px; margin: 0 0 12px;">📞 Get in Touch</h3>
                  <p style="color: #1e3a8a; font-size: 14px; margin: 0; line-height: 1.6;">
                    This could be due to various reasons such as unavailability of requested space, incomplete payment verification, or other technical reasons.
                  </p>
                  <p style="color: #1e3a8a; font-size: 14px; margin: 16px 0 0; line-height: 1.6;">
                    <strong>We'd love to help!</strong> Please contact our team to discuss alternative options or resubmit your booking with updated information.
                  </p>
                </div>

                <div style="text-align: center; margin-top: 30px;">
                  <a href="mailto:info@ae-tech-expo.com" 
                     style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; 
                            padding: 14px 32px; text-decoration: none; border-radius: 8px; 
                            font-weight: 600; font-size: 16px; margin-right: 12px;">
                    Contact Support
                  </a>
                  <a href="https://ae-tech-expo-2026-v1-9mta64e3.sites.blink.new/book-stall" 
                     style="display: inline-block; background: #f3f4f6; color: #374151; 
                            padding: 14px 32px; text-decoration: none; border-radius: 8px; 
                            font-weight: 600; font-size: 16px; border: 1px solid #d1d5db;">
                    Resubmit Booking
                  </a>
                </div>
              </div>
              
              <div style="background: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; margin: 0 0 8px;">
                  <strong>Contact Information</strong>
                </p>
                <p style="color: #9ca3af; font-size: 13px; margin: 0 0 4px;">
                  📧 Email: info@ae-tech-expo.com
                </p>
                <p style="color: #9ca3af; font-size: 13px; margin: 0 0 20px;">
                  📞 Phone: +91 821 123 4567
                </p>
                <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                  © 2026 AE Tech Expo. All rights reserved.
                </p>
              </div>
            </div>
          `,
          text: `
AE Tech Expo 2026 - Stall Booking Status Update

Dear ${booking.name},

We regret to inform you that your stall booking could not be approved at this time.

Booking Details:
- Exhibitor: ${booking.name}
- Organization: ${booking.organization}
- Stall Type: ${booking.stallType}
- Stall Size: ${booking.stallSize}

This could be due to various reasons such as unavailability of requested space, incomplete payment verification, or other technical reasons.

We'd love to help! Please contact our team to discuss alternative options or resubmit your booking with updated information.

Event Details:
Date: January 9-11, 2026
Venue: Maharaja Ground, Mysore

Contact: info@ae-tech-expo.com | +91 821 123 4567

Visit: https://ae-tech-expo-2026-v1-9mta64e3.sites.blink.new
          `
        });
    } catch (error) {
      console.error('Error rejecting booking:', error);
      toast.error('Failed to reject booking');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };
            <Button 
              variant="ghost" 
              className="w-full justify-start" 
              size="sm"
              onClick={() => navigate('/admin')}
            >
              <Store className="mr-2 h-4 w-4" />
              Registrations
            </Button>
          </nav>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3 p-2 bg-muted rounded-lg">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">
                {user?.displayName?.charAt(0) || user?.email?.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user?.displayName || 'Sales Team'}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 h-screen flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
          <div>
            <h2 className="text-xl font-bold">Stall Booking Management</h2>
            <p className="text-sm text-muted-foreground">
              Manage stall bookings, verify payments, and assign stalls
            </p>
          </div>
          <Button onClick={exportToCSV} variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Total Bookings</CardDescription>
                <CardTitle className="text-2xl">{stats.total}</CardTitle>
              </CardHeader>
              <CardContent>
                <Store className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Pending Approval</CardDescription>
                <CardTitle className="text-2xl">{stats.pending}</CardTitle>
              </CardHeader>
              <CardContent>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Approved</CardDescription>
                <CardTitle className="text-2xl">{stats.approved}</CardTitle>
              </CardHeader>
              <CardContent>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Rejected</CardDescription>
                <CardTitle className="text-2xl">{stats.rejected}</CardTitle>
              </CardHeader>
              <CardContent>
                <XCircle className="h-4 w-4 text-red-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Payment Completed</CardDescription>
                <CardTitle className="text-2xl">{stats.paymentCompleted}</CardTitle>
              </CardHeader>
              <CardContent>
                <DollarSign className="h-4 w-4 text-blue-600" />
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or stall number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={filterStatus === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('all')}
                  >
                    All
                  </Button>
                  <Button
                    variant={filterStatus === 'pending' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('pending')}
                  >
                    Pending
                  </Button>
                  <Button
                    variant={filterStatus === 'approved' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('approved')}
                  >
                    Approved
                  </Button>
                  <Button
                    variant={filterStatus === 'rejected' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('rejected')}
                  >
                    Rejected
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredBookings.length === 0 ? (
                <div className="text-center py-12">
                  <Store className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-1">No bookings found</h3>
                  <p className="text-sm text-muted-foreground">
                    {searchTerm || filterStatus !== 'all' 
                      ? 'Try adjusting your filters or search term'
                      : 'Stall bookings will appear here'}
                  </p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exhibitor</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Stall Details</TableHead>
                        <TableHead>Payment</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Stall #</TableHead>
                        <TableHead className="w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{booking.name}</p>
                              <p className="text-xs text-muted-foreground">{booking.organization}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1 text-xs">
                                <Mail className="h-3 w-3 text-muted-foreground" />
                                <a href={`mailto:${booking.email}`} className="text-primary hover:underline">
                                  {booking.email}
                                </a>
                              </div>
                              <div className="flex items-center gap-1 text-xs">
                                <Phone className="h-3 w-3 text-muted-foreground" />
                                <a href={`tel:${booking.phone}`} className="text-primary hover:underline">
                                  {booking.phone}
                                </a>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="text-sm font-medium">{booking.stallType}</p>
                              <p className="text-xs text-muted-foreground">{booking.stallSize}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              {getPaymentBadge(booking.paymentStatus)}
                              {booking.paymentAmount && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  ₹{booking.paymentAmount.toLocaleString()}
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(booking.adminApprovalStatus)}
                          </TableCell>
                          <TableCell>
                            {booking.assignedStallNumber ? (
                              <Badge variant="outline" className="font-mono">
                                <MapPin className="h-3 w-3 mr-1" />
                                {booking.assignedStallNumber}
                              </Badge>
                            ) : (
                              <span className="text-xs text-muted-foreground">Not assigned</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewDetails(booking)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {booking.adminApprovalStatus === 'pending' && (
                                  <>
                                    <DropdownMenuItem onClick={() => handleApprove(booking)}>
                                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                      Approve
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleReject(booking)}>
                                      <XCircle className="h-4 w-4 mr-2 text-red-600" />
                                      Reject
                                    </DropdownMenuItem>
                                  </>
                                )}
                                {booking.adminApprovalStatus === 'approved' && (
                                  <DropdownMenuItem onClick={() => handleApprove(booking)}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit Assignment
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>Complete information about this stall booking</DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Name</Label>
                  <p className="font-medium">{selectedBooking.name}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Organization</Label>
                  <p className="font-medium">{selectedBooking.organization}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Email</Label>
                  <p className="text-sm">{selectedBooking.email}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Phone</Label>
                  <p className="text-sm">{selectedBooking.phone}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Stall Type</Label>
                  <p className="text-sm">{selectedBooking.stallType}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Stall Size</Label>
                  <p className="text-sm">{selectedBooking.stallSize}</p>
                </div>
                {selectedBooking.requestedLocation && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Requested Location</Label>
                    <p className="text-sm">{selectedBooking.requestedLocation}</p>
                  </div>
                )}
                {selectedBooking.specialRequirements && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Special Requirements</Label>
                    <p className="text-sm">{selectedBooking.specialRequirements}</p>
                  </div>
                )}
                <div>
                  <Label className="text-xs text-muted-foreground">Payment Status</Label>
                  <div className="mt-1">{getPaymentBadge(selectedBooking.paymentStatus)}</div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Payment Amount</Label>
                  <p className="text-sm font-semibold">
                    {selectedBooking.paymentAmount ? `₹${selectedBooking.paymentAmount.toLocaleString()}` : 'Not specified'}
                  </p>
                </div>
                {selectedBooking.paymentTransactionId && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Transaction ID</Label>
                    <p className="text-sm font-mono">{selectedBooking.paymentTransactionId}</p>
                  </div>
                )}
                {selectedBooking.paymentReceiptUrl && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Payment Receipt</Label>
                    <a 
                      href={selectedBooking.paymentReceiptUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      View Receipt
                    </a>
                  </div>
                )}
                <div>
                  <Label className="text-xs text-muted-foreground">Approval Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedBooking.adminApprovalStatus)}</div>
                </div>
                {selectedBooking.assignedStallNumber && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Assigned Stall</Label>
                    <p className="text-sm font-semibold">{selectedBooking.assignedStallNumber}</p>
                  </div>
                )}
                {selectedBooking.assignedBy && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Assigned By</Label>
                    <p className="text-sm">{selectedBooking.assignedBy}</p>
                  </div>
                )}
                {selectedBooking.adminNotes && (
                  <div className="col-span-2">
                    <Label className="text-xs text-muted-foreground">Admin Notes</Label>
                    <p className="text-sm">{selectedBooking.adminNotes}</p>
                  </div>
                )}
                <div>
                  <Label className="text-xs text-muted-foreground">Created At</Label>
                  <p className="text-xs">{new Date(selectedBooking.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Updated At</Label>
                  <p className="text-xs">{new Date(selectedBooking.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <Dialog open={isApprovalDialogOpen} onOpenChange={setIsApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Stall Booking</DialogTitle>
            <DialogDescription>
              Assign a stall number and add any notes for this booking
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="stallNumber">Stall Number *</Label>
              <Input
                id="stallNumber"
                value={stallNumber}
                onChange={(e) => setStallNumber(e.target.value)}
                placeholder="e.g., A-101"
              />
            </div>
            <div>
              <Label htmlFor="adminNotes">Admin Notes</Label>
              <Textarea
                id="adminNotes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add any notes about this approval..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsApprovalDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmApproval}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve & Assign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
