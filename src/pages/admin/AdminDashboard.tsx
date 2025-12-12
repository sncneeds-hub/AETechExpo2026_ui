import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import BackendSetupGuide from '@/components/admin/BackendSetupGuide';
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
  XCircle,
  Eye,
  MapPin,
  Users,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface AdminNoteHistory {
  note: string;
  addedBy: string;
  addedAt: string;
  action: 'note_added' | 'approved' | 'rejected';
}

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
  salesStatus: string;
  salesContact?: string;
  salesNotes?: string;
  assignedStallNumber?: string;
  adminApprovalStatus: 'pending' | 'approved' | 'rejected';
  adminNotes?: string;
  adminNotesHistory?: AdminNoteHistory[];
  createdAt: string;
  updatedAt: string;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<StallBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('pending');
  const [selectedBooking, setSelectedBooking] = useState<StallBooking | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isApprovalDialogOpen, setIsApprovalDialogOpen] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [approvalType, setApprovalType] = useState<'approve' | 'reject'>('approve');
  const [hasConnectionError, setHasConnectionError] = useState(false);

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/staff-login');
      return;
    }
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);

  const fetchBookings = async () => {
    setIsLoading(true);
    setHasConnectionError(false);
    try {
      const { apiService } = await import('@/services/api');
      // Fetch all bookings - no filter to get all MongoDB data
      const response = await apiService.getAllStallBookings();
      if (response.success && response.data) {
        setBookings(response.data as unknown as StallBooking[]);
        setHasConnectionError(false);
      } else {
        throw new Error(response.message || 'Failed to fetch bookings');
      }
    } catch (error: any) {
      console.error('Error fetching bookings:', error);
      
      // Check if it's an authentication error
      if (error.message && (
        error.message.includes('Session expired') || 
        error.message.includes('Authentication required') ||
        error.message.includes('Invalid token')
      )) {
        toast.error('Session expired. Please log in again.');
        await logout();
        navigate('/staff-login');
        return;
      }
      
      setHasConnectionError(true);
      toast.error('Failed to load stall bookings. Make sure the backend server is running.');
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
    setAdminNotes(booking.adminNotes || '');
    setApprovalType('approve');
    setIsApprovalDialogOpen(true);
  };

  const handleReject = (booking: StallBooking) => {
    setSelectedBooking(booking);
    setAdminNotes(booking.adminNotes || '');
    setApprovalType('reject');
    setIsApprovalDialogOpen(true);
  };

  const confirmApproval = async () => {
    if (!selectedBooking) return;

    try {
      const { apiService } = await import('@/services/api');
      const response = await apiService.updateStallBookingAdmin(selectedBooking.id, {
        adminApprovalStatus: approvalType === 'approve' ? 'approved' : 'rejected',
        adminNotes: adminNotes.trim(),
        stallNumber: selectedBooking.assignedStallNumber || ''
      });

      if (response.success && response.data) {
        setBookings(bookings.map(b => 
          b.id === selectedBooking.id ? response.data : b
        ));
        toast.success(`Booking ${approvalType === 'approve' ? 'approved' : 'rejected'} successfully`);
        setIsApprovalDialogOpen(false);
        setAdminNotes('');
        
        // Refresh to remove from pending list
        fetchBookings();
      } else {
        throw new Error(response.message || 'Failed to update booking');
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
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
    
    const matchesFilter = filterStatus === 'all' || b.adminApprovalStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.adminApprovalStatus === 'pending').length,
    approved: bookings.filter(b => b.adminApprovalStatus === 'approved').length,
    rejected: bookings.filter(b => b.adminApprovalStatus === 'rejected').length
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    
    return (
      <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4 icon-pulse" />
          <p className="text-sm text-muted-foreground">Loading dashboard data from MongoDB...</p>
        </div>
      </div>
    );
  }

  // Show setup guide if there's a connection error
  if (hasConnectionError) {
    return <BackendSetupGuide />;
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 h-screen flex flex-col border-r border-border bg-card">
        <div className="h-16 border-b border-border flex items-center px-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shimmer hover-lift">
              <span className="text-sm font-bold text-white">AE</span>
            </div>
            <div>
              <h1 className="text-xs font-bold gradient-text">AE Tech Expo</h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Admin Panel
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-2">
            <Button variant="default" className="w-full justify-start shimmer" size="sm">
              <Store className="mr-2 h-4 w-4 icon-rotate" />
              Stall Approvals
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover-lift" 
              size="sm"
              onClick={() => navigate('/admin')}
            >
              <Users className="mr-2 h-4 w-4 icon-rotate" />
              Registrations
            </Button>
          </nav>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3 p-2 bg-muted rounded-lg hover-lift">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shimmer">
              <span className="text-xs font-bold text-white">
                {user?.displayName?.charAt(0) || user?.email?.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary icon-pulse" />
                {user?.displayName || 'Admin'}
              </p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full hover-lift" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4 icon-rotate" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 h-screen flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
          <div>
            <h2 className="text-xl font-bold gradient-text flex items-center gap-2">
              <TrendingUp className="w-5 h-5 icon-bounce" />
              Admin Approval Dashboard
            </h2>
            <p className="text-sm text-muted-foreground">
              Review and approve stall bookings from sales team
            </p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="hover-lift hover-glow stagger-item">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <CardDescription className="text-xs">Total Submitted</CardDescription>
                  <Store className="w-4 h-4 text-muted-foreground icon-float-subtle" />
                </div>
                <CardTitle className="text-2xl gradient-text">{stats.total}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="hover-lift hover-glow stagger-item">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <CardDescription className="text-xs">Pending Approval</CardDescription>
                  <Clock className="w-4 h-4 text-yellow-600 icon-pulse" />
                </div>
                <CardTitle className="text-2xl text-yellow-600">{stats.pending}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="hover-lift hover-glow stagger-item">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <CardDescription className="text-xs">Approved</CardDescription>
                  <CheckCircle className="w-4 h-4 text-green-600 icon-glow" />
                </div>
                <CardTitle className="text-2xl text-green-600">{stats.approved}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="hover-lift hover-glow stagger-item">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <CardDescription className="text-xs">Rejected</CardDescription>
                  <XCircle className="w-4 h-4 text-red-600 icon-rotate" />
                </div>
                <CardTitle className="text-2xl text-red-600">{stats.rejected}</CardTitle>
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
                    variant={filterStatus === 'pending' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('pending')}
                    className="hover-lift"
                  >
                    <Clock className="mr-1 w-3 h-3" />
                    Pending
                  </Button>
                  <Button
                    variant={filterStatus === 'approved' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('approved')}
                    className="hover-lift"
                  >
                    <CheckCircle className="mr-1 w-3 h-3" />
                    Approved
                  </Button>
                  <Button
                    variant={filterStatus === 'rejected' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('rejected')}
                    className="hover-lift"
                  >
                    <XCircle className="mr-1 w-3 h-3" />
                    Rejected
                  </Button>
                  <Button
                    variant={filterStatus === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterStatus('all')}
                    className="hover-lift"
                  >
                    <Store className="mr-1 w-3 h-3" />
                    All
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
                    {filterStatus === 'pending' 
                      ? 'No pending approvals at the moment'
                      : 'Try adjusting your filters'}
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
                        <TableHead>Sales Info</TableHead>
                        <TableHead>Status</TableHead>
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
                              <p className="text-sm font-medium">{booking.stallSize}</p>
                              {booking.assignedStallNumber && (
                                <Badge variant="outline" className="font-mono text-xs mt-1">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {booking.assignedStallNumber}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-xs">
                              <p className="font-medium">{booking.salesContact}</p>
                              <p className="text-muted-foreground capitalize">{booking.salesStatus?.replace(/_/g, ' ')}</p>
                            </div>
                          </TableCell>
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
              <div>
                <Label className="text-xs text-muted-foreground">Assigned Stall</Label>
                <p className="text-sm font-semibold">{selectedBooking.assignedStallNumber}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Payment Status</Label>
                <p className="text-sm">{selectedBooking.paymentStatus}</p>
              </div>
              {selectedBooking.paymentAmount && (
                <div>
                  <Label className="text-xs text-muted-foreground">Payment Amount</Label>
                  <p className="text-sm font-semibold">₹{selectedBooking.paymentAmount.toLocaleString()}</p>
                </div>
              )}
              <div>
                <Label className="text-xs text-muted-foreground">Sales Contact</Label>
                <p className="text-sm">{selectedBooking.salesContact}</p>
              </div>
              {selectedBooking.salesNotes && (
                <div className="col-span-2">
                  <Label className="text-xs text-muted-foreground">Sales Notes</Label>
                  <p className="text-sm">{selectedBooking.salesNotes}</p>
                </div>
              )}
              {selectedBooking.adminNotes && (
                <div className="col-span-2">
                  <Label className="text-xs text-muted-foreground">Current Admin Notes</Label>
                  <p className="text-sm">{selectedBooking.adminNotes}</p>
                </div>
              )}
              {selectedBooking.adminNotesHistory && selectedBooking.adminNotesHistory.length > 0 && (
                <div className="col-span-2">
                  <Label className="text-xs text-muted-foreground mb-2 block">Admin Notes History</Label>
                  <div className="space-y-3 max-h-60 overflow-y-auto border rounded-md p-3 bg-muted/30">
                    {selectedBooking.adminNotesHistory.map((history, index) => (
                      <div key={index} className="border-l-2 border-primary/30 pl-3 pb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={
                            history.action === 'approved' ? 'default' :
                            history.action === 'rejected' ? 'destructive' : 'secondary'
                          } className="text-xs">
                            {history.action === 'approved' ? '✓ Approved' :
                             history.action === 'rejected' ? '✗ Rejected' : '📝 Note'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            by {history.addedBy}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            • {new Date(history.addedAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm">{history.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <Dialog open={isApprovalDialogOpen} onOpenChange={setIsApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {approvalType === 'approve' ? 'Approve Booking' : 'Reject Booking'}
            </DialogTitle>
            <DialogDescription>
              {approvalType === 'approve' 
                ? 'Add any final notes before approving this booking'
                : 'Please provide a reason for rejecting this booking'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="adminNotes">Admin Notes {approvalType === 'reject' && '*'}</Label>
              <Textarea
                id="adminNotes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder={approvalType === 'approve' 
                  ? "Add any final notes..." 
                  : "Explain why this booking is being rejected..."}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsApprovalDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={confirmApproval}
              variant={approvalType === 'approve' ? 'default' : 'destructive'}
            >
              {approvalType === 'approve' ? (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve Booking
                </>
              ) : (
                <>
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject Booking
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
