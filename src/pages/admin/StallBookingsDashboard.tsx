import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'react-hot-toast';
import { 
  Store, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Clock,
  TrendingUp,
  Users,
  DollarSign,
  Filter
} from 'lucide-react';
import { apiService } from '@/services/api';

interface StallBooking {
  _id?: string;
  id?: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  stallType: string;
  stallSize: string;
  requestedLocation?: string;
  specialRequirements?: string;
  paymentStatus: 'pending' | 'completed' | 'verified' | 'failed';
  paymentAmount: number;
  paymentTransactionId?: string;
  paymentReceiptUrl?: string;
  adminApprovalStatus: 'pending' | 'approved' | 'rejected';
  adminNotes?: string;
  stallNumber?: string;
  createdAt: string;
  updatedAt: string;
}

interface BookingStats {
  totalBookings: number;
  approvalStats: {
    pending: number;
    approved: number;
    rejected: number;
  };
  paymentStats: {
    pending: number;
    completed: number;
    verified: number;
  };
  totalRevenue: number;
}

export default function StallBookingsDashboard() {
  const [bookings, setBookings] = useState<StallBooking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<StallBooking[]>([]);
  const [stats, setStats] = useState<BookingStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<StallBooking | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Filters
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [approvalFilter, setApprovalFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Edit form state
  const [editForm, setEditForm] = useState({
    paymentStatus: '',
    adminApprovalStatus: '',
    adminNotes: '',
    stallNumber: ''
  });

  useEffect(() => {
    loadBookings();
    loadStats();
  }, []);

  useEffect(() => {
    let filtered = [...bookings];

    // Payment status filter
    if (paymentFilter !== 'all') {
      filtered = filtered.filter(b => b.paymentStatus === paymentFilter);
    }

    // Approval status filter
    if (approvalFilter !== 'all') {
      filtered = filtered.filter(b => b.adminApprovalStatus === approvalFilter);
    }

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b =>
        b.name.toLowerCase().includes(query) ||
        b.email.toLowerCase().includes(query) ||
        b.organization.toLowerCase().includes(query) ||
        b.phone.includes(query)
      );
    }

    setFilteredBookings(filtered);
  }, [bookings, paymentFilter, approvalFilter, searchQuery]);

  const loadBookings = async () => {
    try {
      setIsLoading(true);
      
      // Fetch from MongoDB via Express API
      const response = await apiService.getAllStallBookings();
      if (response.success && response.data) {
        setBookings(response.data);
      } else {
        setBookings([]);
      }
    } catch (error: any) {
      console.error('Error loading bookings from MongoDB:', error);
      toast.error('Failed to load stall bookings from database');
      setBookings([]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await apiService.getStallBookingStats();
      if (response.success && response.data) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleViewDetails = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setEditForm({
      paymentStatus: booking.paymentStatus,
      adminApprovalStatus: booking.adminApprovalStatus,
      adminNotes: booking.adminNotes || '',
      stallNumber: booking.stallNumber || ''
    });
    setIsDialogOpen(true);
  };

  const handleUpdateBooking = async () => {
    if (!selectedBooking) return;

    setIsUpdating(true);
    try {
      const bookingId = selectedBooking._id || selectedBooking.id;
      if (!bookingId) throw new Error('Booking ID not found');

      await apiService.updateStallBooking(bookingId, editForm);
      
      toast.success('Booking updated successfully');
      setIsDialogOpen(false);
      loadBookings();
      loadStats();
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteBooking = async (booking: StallBooking) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
      const bookingId = booking._id || booking.id;
      if (!bookingId) throw new Error('Booking ID not found');

      await apiService.deleteStallBooking(bookingId);
      
      toast.success('Booking deleted successfully');
      loadBookings();
      loadStats();
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast.error('Failed to delete booking');
    }
  };

  const getPaymentStatusBadge = (status: string) => {
    const variants = {
      pending: 'secondary',
      completed: 'default',
      verified: 'default',
      failed: 'destructive'
    };
    return (
      <Badge variant={variants[status as keyof typeof variants] as any}>
        {status}
      </Badge>
    );
  };

  const getApprovalStatusBadge = (status: string) => {
    const config = {
      pending: { variant: 'secondary', icon: Clock },
      approved: { variant: 'default', icon: CheckCircle2 },
      rejected: { variant: 'destructive', icon: XCircle }
    };
    const { variant, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge variant={variant as any} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Organization', 'Stall Type', 'Stall Size', 'Amount', 'Payment Status', 'Approval Status', 'Date'];
    const rows = filteredBookings.map(b => [
      b.name,
      b.email,
      b.phone,
      b.organization,
      b.stallType,
      b.stallSize,
      `₹${b.paymentAmount}`,
      b.paymentStatus,
      b.adminApprovalStatus,
      new Date(b.createdAt).toLocaleDateString()
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stall-bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Store className="h-12 w-12 animate-pulse text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4 sm:p-6 lg:p-8 mt-20">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Store className="h-8 w-8 text-primary" />
              Stall Bookings Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage all stall bookings for AE Tech Expo 2026
            </p>
          </div>
          <Button onClick={exportToCSV} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold">{stats.totalBookings}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending Approval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span className="text-2xl font-bold">{stats.approvalStats.pending}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold">{stats.approvalStats.approved}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <span className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Payment Status</Label>
              <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Approval Status</Label>
              <Select value={approvalFilter} onValueChange={setApprovalFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Search</Label>
              <Input
                placeholder="Name, email, organization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Bookings ({filteredBookings.length})</CardTitle>
            <CardDescription>
              View and manage all stall booking requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Organization</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Stall Details</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                        No bookings found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredBookings.map((booking) => (
                      <TableRow key={booking._id || booking.id}>
                        <TableCell className="font-medium">{booking.name}</TableCell>
                        <TableCell>{booking.organization}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{booking.email}</div>
                            <div className="text-muted-foreground">{booking.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="font-medium">{booking.stallSize}</div>
                            <div className="text-muted-foreground">{booking.stallType}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          ₹{booking.paymentAmount.toLocaleString()}
                        </TableCell>
                        <TableCell>{getPaymentStatusBadge(booking.paymentStatus)}</TableCell>
                        <TableCell>{getApprovalStatusBadge(booking.adminApprovalStatus)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewDetails(booking)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteBooking(booking)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>
              View and update booking information
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Exhibitor Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Exhibitor Information</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Name:</span>
                    <p className="font-medium">{selectedBooking.name}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Organization:</span>
                    <p className="font-medium">{selectedBooking.organization}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <p className="font-medium">{selectedBooking.email}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <p className="font-medium">{selectedBooking.phone}</p>
                  </div>
                </div>
              </div>

              {/* Stall Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Stall Information</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Type:</span>
                    <p className="font-medium">{selectedBooking.stallType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Size:</span>
                    <p className="font-medium">{selectedBooking.stallSize}</p>
                  </div>
                  {selectedBooking.requestedLocation && (
                    <div className="col-span-2">
                      <span className="text-muted-foreground">Requested Location:</span>
                      <p className="font-medium">{selectedBooking.requestedLocation}</p>
                    </div>
                  )}
                  {selectedBooking.specialRequirements && (
                    <div className="col-span-2">
                      <span className="text-muted-foreground">Special Requirements:</span>
                      <p className="font-medium">{selectedBooking.specialRequirements}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Info */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Payment Information</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Amount:</span>
                    <p className="font-medium">₹{selectedBooking.paymentAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Transaction ID:</span>
                    <p className="font-medium">{selectedBooking.paymentTransactionId || 'N/A'}</p>
                  </div>
                  {selectedBooking.paymentReceiptUrl && (
                    <div className="col-span-2">
                      <a
                        href={selectedBooking.paymentReceiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        View Payment Receipt
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Edit Form */}
              <div className="space-y-4 pt-4 border-t">
                <h4 className="font-semibold text-sm">Update Status</h4>
                
                <div className="space-y-2">
                  <Label>Payment Status</Label>
                  <Select 
                    value={editForm.paymentStatus} 
                    onValueChange={(value) => setEditForm({...editForm, paymentStatus: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Approval Status</Label>
                  <Select 
                    value={editForm.adminApprovalStatus} 
                    onValueChange={(value) => setEditForm({...editForm, adminApprovalStatus: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Stall Number</Label>
                  <Input
                    placeholder="e.g., A-101"
                    value={editForm.stallNumber}
                    onChange={(e) => setEditForm({...editForm, stallNumber: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Admin Notes</Label>
                  <Textarea
                    placeholder="Add internal notes..."
                    value={editForm.adminNotes}
                    onChange={(e) => setEditForm({...editForm, adminNotes: e.target.value})}
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateBooking} disabled={isUpdating}>
              {isUpdating ? 'Updating...' : 'Update Booking'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
