import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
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
  MoreVertical,
  Mail,
  Phone,
  Loader2,
  LogOut,
  CheckCircle,
  Clock,
  Eye,
  UserCheck,
  MapPin,
  DollarSign,
  Send
} from 'lucide-react';
import { toast } from 'react-hot-toast';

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
  salesStatus: 'new' | 'contacted' | 'stall_assigned' | 'payment_verified' | 'sent_to_admin';
  salesContact?: string;
  salesNotes?: string;
  assignedStallNumber?: string;
  adminApprovalStatus: 'pending' | 'approved' | 'rejected';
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
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [isAssignStallDialogOpen, setIsAssignStallDialogOpen] = useState(false);
  const [isVerifyPaymentDialogOpen, setIsVerifyPaymentDialogOpen] = useState(false);
  
  const [salesNotes, setSalesNotes] = useState('');
  const [stallNumber, setStallNumber] = useState('');
  const [paymentVerified, setPaymentVerified] = useState(false);

  useEffect(() => {
    if (user?.role !== 'sales') {
      navigate('/staff-login');
      return;
    }
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.getAllStallBookings();
      if (response.success && response.data) {
        setBookings(response.data as unknown as StallBooking[]);
      } else {
        throw new Error(response.message || 'Failed to fetch bookings');
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load stall bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setIsDetailDialogOpen(true);
  };

  const handleContactCustomer = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setSalesNotes(booking.salesNotes || '');
    setIsContactDialogOpen(true);
  };

  const confirmContact = async () => {
    if (!selectedBooking) return;

    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.updateStallBookingSales(selectedBooking.id, {
        salesStatus: 'contacted',
        salesContact: user?.email || '',
        salesNotes: salesNotes.trim()
      });

      if (response.success && response.data) {
        setBookings(bookings.map(b => 
          b.id === selectedBooking.id ? response.data : b
        ));
        toast.success('Customer contacted successfully');
        setIsContactDialogOpen(false);
        setSalesNotes('');
      } else {
        throw new Error(response.message || 'Failed to update booking');
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking status');
    }
  };

  const handleAssignStall = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setStallNumber(booking.assignedStallNumber || '');
    setIsAssignStallDialogOpen(true);
  };

  const confirmAssignStall = async () => {
    if (!selectedBooking || !stallNumber.trim()) {
      toast.error('Please enter a stall number');
      return;
    }

    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.updateStallBookingSales(selectedBooking.id, {
        salesStatus: 'stall_assigned',
        assignedStallNumber: stallNumber.trim()
      });

      if (response.success && response.data) {
        setBookings(bookings.map(b => 
          b.id === selectedBooking.id ? response.data : b
        ));
        toast.success('Stall assigned successfully');
        setIsAssignStallDialogOpen(false);
        setStallNumber('');
      } else {
        throw new Error(response.message || 'Failed to assign stall');
      }
    } catch (error) {
      console.error('Error assigning stall:', error);
      toast.error('Failed to assign stall');
    }
  };

  const handleVerifyPayment = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setPaymentVerified(booking.paymentStatus === 'verified');
    setIsVerifyPaymentDialogOpen(true);
  };

  const confirmVerifyPayment = async () => {
    if (!selectedBooking) return;

    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.updateStallBookingSales(selectedBooking.id, {
        salesStatus: 'payment_verified',
        paymentStatus: 'verified'
      });

      if (response.success && response.data) {
        setBookings(bookings.map(b => 
          b.id === selectedBooking.id ? response.data : b
        ));
        toast.success('Payment verified successfully');
        setIsVerifyPaymentDialogOpen(false);
      } else {
        throw new Error(response.message || 'Failed to verify payment');
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      toast.error('Failed to verify payment');
    }
  };

  const handleSendToAdmin = async (booking: StallBooking) => {
    if (!booking.assignedStallNumber) {
      toast.error('Please assign a stall number first');
      return;
    }
    if (booking.paymentStatus !== 'verified') {
      toast.error('Please verify payment first');
      return;
    }

    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.updateStallBookingSales(booking.id, {
        salesStatus: 'sent_to_admin'
      });

      if (response.success && response.data) {
        setBookings(bookings.map(b => 
          b.id === booking.id ? response.data : b
        ));
        toast.success('Booking sent to admin for approval');
      } else {
        throw new Error(response.message || 'Failed to send to admin');
      }
    } catch (error) {
      console.error('Error sending to admin:', error);
      toast.error('Failed to send to admin');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/staff-login');
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.assignedStallNumber && b.assignedStallNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || b.salesStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: bookings.length,
    new: bookings.filter(b => b.salesStatus === 'new').length,
    contacted: bookings.filter(b => b.salesStatus === 'contacted').length,
    stallAssigned: bookings.filter(b => b.salesStatus === 'stall_assigned').length,
    paymentVerified: bookings.filter(b => b.salesStatus === 'payment_verified').length,
    sentToAdmin: bookings.filter(b => b.salesStatus === 'sent_to_admin').length,
    adminApproved: bookings.filter(b => b.adminApprovalStatus === 'approved').length
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-blue-100 text-blue-800',
      contacted: 'bg-purple-100 text-purple-800',
      stall_assigned: 'bg-indigo-100 text-indigo-800',
      payment_verified: 'bg-green-100 text-green-800',
      sent_to_admin: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    
    return (
      <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>
        {status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 h-screen flex flex-col border-r border-border bg-card">
        <div className="h-16 border-b border-border flex items-center px-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-white">AE</span>
            </div>
            <div>
              <h1 className="text-xs font-bold gradient-text">AE Tech Expo</h1>
              <p className="text-xs text-muted-foreground">Sales Panel</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-2">
            <Button variant="default" className="w-full justify-start" size="sm">
              <Store className="mr-2 h-4 w-4" />
              Stall Bookings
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
              <p className="text-xs font-medium truncate">{user?.displayName || 'Sales Rep'}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 h-screen flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
          <div>
            <h2 className="text-xl font-bold">Sales Dashboard</h2>
            <p className="text-sm text-muted-foreground">
              Manage stall bookings and customer relationships
            </p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Total</CardDescription>
                <CardTitle className="text-2xl">{stats.total}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">New</CardDescription>
                <CardTitle className="text-2xl text-blue-600">{stats.new}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Contacted</CardDescription>
                <CardTitle className="text-2xl text-purple-600">{stats.contacted}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Assigned</CardDescription>
                <CardTitle className="text-2xl text-indigo-600">{stats.stallAssigned}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Verified</CardDescription>
                <CardTitle className="text-2xl text-green-600">{stats.paymentVerified}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">With Admin</CardDescription>
                <CardTitle className="text-2xl text-yellow-600">{stats.sentToAdmin}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Approved</CardDescription>
                <CardTitle className="text-2xl text-green-600">{stats.adminApproved}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Filters */}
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
                    variant={filterStatus === 'new' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('new')}
                  >
                    New
                  </Button>
                  <Button
                    variant={filterStatus === 'contacted' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('contacted')}
                  >
                    Contacted
                  </Button>
                  <Button
                    variant={filterStatus === 'payment_verified' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('payment_verified')}
                  >
                    Verified
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredBookings.length === 0 ? (
                <div className="text-center py-12">
                  <Store className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-1">No bookings found</h3>
                  <p className="text-sm text-muted-foreground">
                    {searchTerm || filterStatus !== 'all' 
                      ? 'Try adjusting your filters'
                      : 'Stall bookings will appear here'}
                  </p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Stall</TableHead>
                        <TableHead>Sales Status</TableHead>
                        <TableHead>Admin Status</TableHead>
                        <TableHead>Actions</TableHead>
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
                                <Mail className="h-3 w-3" />
                                <span className="truncate max-w-[150px]">{booking.email}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs">
                                <Phone className="h-3 w-3" />
                                <span>{booking.phone}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="text-sm">{booking.stallSize}</p>
                              {booking.assignedStallNumber && (
                                <Badge variant="outline" className="font-mono text-xs mt-1">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {booking.assignedStallNumber}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{getStatusBadge(booking.salesStatus)}</TableCell>
                          <TableCell>{getStatusBadge(booking.adminApprovalStatus)}</TableCell>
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
                                {booking.salesStatus === 'new' && (
                                  <DropdownMenuItem onClick={() => handleContactCustomer(booking)}>
                                    <UserCheck className="h-4 w-4 mr-2" />
                                    Mark as Contacted
                                  </DropdownMenuItem>
                                )}
                                {(booking.salesStatus === 'contacted' || booking.salesStatus === 'stall_assigned') && (
                                  <DropdownMenuItem onClick={() => handleAssignStall(booking)}>
                                    <MapPin className="h-4 w-4 mr-2" />
                                    Assign Stall
                                  </DropdownMenuItem>
                                )}
                                {booking.salesStatus === 'stall_assigned' && (
                                  <DropdownMenuItem onClick={() => handleVerifyPayment(booking)}>
                                    <DollarSign className="h-4 w-4 mr-2" />
                                    Verify Payment
                                  </DropdownMenuItem>
                                )}
                                {booking.salesStatus === 'payment_verified' && booking.adminApprovalStatus === 'pending' && (
                                  <DropdownMenuItem onClick={() => handleSendToAdmin(booking)}>
                                    <Send className="h-4 w-4 mr-2" />
                                    Send to Admin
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
          </DialogHeader>
          {selectedBooking && (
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
              {selectedBooking.assignedStallNumber && (
                <div>
                  <Label className="text-xs text-muted-foreground">Assigned Stall</Label>
                  <p className="text-sm font-semibold">{selectedBooking.assignedStallNumber}</p>
                </div>
              )}
              <div>
                <Label className="text-xs text-muted-foreground">Payment Status</Label>
                <p className="text-sm">{selectedBooking.paymentStatus}</p>
              </div>
              {selectedBooking.salesNotes && (
                <div className="col-span-2">
                  <Label className="text-xs text-muted-foreground">Sales Notes</Label>
                  <p className="text-sm">{selectedBooking.salesNotes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark as Contacted</DialogTitle>
            <DialogDescription>
              Add notes about your conversation with the customer
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="salesNotes">Contact Notes</Label>
              <Textarea
                id="salesNotes"
                value={salesNotes}
                onChange={(e) => setSalesNotes(e.target.value)}
                placeholder="Record details about your call or meeting..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsContactDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmContact}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Mark as Contacted
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Stall Dialog */}
      <Dialog open={isAssignStallDialogOpen} onOpenChange={setIsAssignStallDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Stall Number</DialogTitle>
            <DialogDescription>
              Enter the stall number for this booking
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="stallNumber">Stall Number *</Label>
              <Input
                id="stallNumber"
                value={stallNumber}
                onChange={(e) => setStallNumber(e.target.value)}
                placeholder="e.g., A-101, B-25"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAssignStallDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmAssignStall}>
              <MapPin className="mr-2 h-4 w-4" />
              Assign Stall
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Verify Payment Dialog */}
      <Dialog open={isVerifyPaymentDialogOpen} onOpenChange={setIsVerifyPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Payment</DialogTitle>
            <DialogDescription>
              Confirm that you have verified the payment for this booking
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <strong>Amount:</strong> ₹{selectedBooking.paymentAmount?.toLocaleString()}
                </p>
                {selectedBooking.paymentTransactionId && (
                  <p className="text-sm mt-1">
                    <strong>Transaction ID:</strong> {selectedBooking.paymentTransactionId}
                  </p>
                )}
                {selectedBooking.paymentReceiptUrl && (
                  <a 
                    href={selectedBooking.paymentReceiptUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline mt-1 block"
                  >
                    View Payment Receipt
                  </a>
                )}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsVerifyPaymentDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmVerifyPayment}>
              <DollarSign className="mr-2 h-4 w-4" />
              Verify Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
