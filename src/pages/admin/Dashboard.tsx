import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import BackendSetupGuide from '@/components/admin/BackendSetupGuide';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Users, 
  Store, 
  Award, 
  GraduationCap, 
  Crown,
  Search,
  Download,
  MoreVertical,
  Trash2,
  Mail,
  Phone,
  Loader2,
  LogOut,
  BarChart3,
  MousePointerClick,
  TrendingUp
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

interface Registration {
  id: string;
  name: string;
  designation: string;
  organization: string;
  email: string;
  phone: string;
  interestedIn: string;
  createdAt: string;
  userId?: string;
}

interface AnalyticsEvent {
  id: string;
  eventName: string;
  timestamp: number;
  pathname: string;
  userId?: string;
  userEmail?: string;
  sessionId: string;
  metadata?: {
    button_id?: string;
    button_text?: string;
    section?: string;
    action?: string;
  };
}

const interestIcons = {
  'vendor-stall': Store,
  'award': Award,
  'academic-showcase': GraduationCap,
  'vip-visitor-pass': Crown
};

const interestLabels = {
  'vendor-stall': 'Vendor Stall',
  'award': 'Award Nomination',
  'academic-showcase': 'Academic Showcase',
  'vip-visitor-pass': 'VIP Visitor Pass'
};

const interestColors = {
  'vendor-stall': 'bg-blue-100 text-blue-800 border-blue-200',
  'award': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'academic-showcase': 'bg-green-100 text-green-800 border-green-200',
  'vip-visitor-pass': 'bg-purple-100 text-purple-800 border-purple-200'
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('registrations');
  const [hasConnectionError, setHasConnectionError] = useState(false);

  useEffect(() => {
    fetchRegistrations();
    fetchAnalytics();
  }, []);

  const fetchRegistrations = async () => {
    setIsLoading(true);
    setHasConnectionError(false);
    try {
      const response = await apiService.getAllRegistrations();
      if (response.success && response.data) {
        // Transform MongoDB data to match Registration interface
        const transformedData = response.data.map((item: any) => ({
          id: item._id || item.id,
          name: item.name,
          designation: item.designation,
          organization: item.organization,
          email: item.email,
          phone: item.phone,
          interestedIn: item.interestedIn,
          createdAt: item.createdAt || item.registeredAt || new Date().toISOString(),
          userId: item.userId
        }));
        setRegistrations(transformedData);
        setHasConnectionError(false);
      } else {
        throw new Error(response.message || 'No data in response');
      }
    } catch (error) {
      console.error('Error fetching registrations:', error);
      setHasConnectionError(true);
      toast.error('Failed to load registrations from MongoDB. Make sure the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    setIsLoadingAnalytics(true);
    try {
      // Analytics functionality removed - Blink SDK no longer used
      setAnalyticsEvents([]);
    } catch (error: any) {
      console.error('Error fetching analytics:', error);
      setAnalyticsEvents([]);
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this registration?')) return;
    
    try {
      // Call API to delete registration from MongoDB
      await apiService.deleteRegistration(id);
      
      // Optimistically update UI by removing the registration
      setRegistrations(registrations.filter(r => r.id !== id));
      toast.success('Registration deleted successfully');
    } catch (error) {
      console.error('Error deleting registration:', error);
      toast.error('Failed to delete registration');
      // Refresh to restore state if delete failed
      fetchRegistrations();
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

  const exportToCSV = () => {
    const headers = ['Name', 'Designation', 'Organization', 'Email', 'Phone', 'Interest', 'Registration Date'];
    const rows = filteredRegistrations.map(r => [
      r.name,
      r.designation,
      r.organization,
      r.email,
      r.phone,
      interestLabels[r.interestedIn as keyof typeof interestLabels] || r.interestedIn,
      new Date(r.createdAt).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ae-tech-expo-registrations-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Registrations exported successfully');
  };

  const filteredRegistrations = registrations.filter(r => {
    const matchesSearch = 
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.organization.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || r.interestedIn === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: registrations.length,
    vendorStall: registrations.filter(r => r.interestedIn === 'vendor-stall').length,
    award: registrations.filter(r => r.interestedIn === 'award').length,
    academicShowcase: registrations.filter(r => r.interestedIn === 'academic-showcase').length,
    vipVisitor: registrations.filter(r => r.interestedIn === 'vip-visitor-pass').length
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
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
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-white">AE</span>
            </div>
            <div>
              <h1 className="text-xs font-bold gradient-text">AE Tech Expo</h1>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-2">
            <Button 
              variant={activeTab === 'registrations' ? 'default' : 'ghost'} 
              className="w-full justify-start" 
              size="sm"
              onClick={() => setActiveTab('registrations')}
            >
              <Users className="mr-2 h-4 w-4" />
              Registrations
            </Button>
            <Button 
              variant={activeTab === 'analytics' ? 'default' : 'ghost'} 
              className="w-full justify-start" 
              size="sm"
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Analytics
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start" 
              size="sm"
              onClick={() => navigate('/admin/sales')}
            >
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
              <p className="text-xs font-medium truncate">{user?.displayName || 'Admin'}</p>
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
            <h2 className="text-xl font-bold">
              {activeTab === 'registrations' ? 'Event Registrations' : 'Analytics Dashboard'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {activeTab === 'registrations' 
                ? 'Manage and view all registrations for AE Tech Expo 2026'
                : 'Track CTA clicks and user engagement metrics'}
            </p>
          </div>
          {activeTab === 'registrations' && (
            <Button onClick={exportToCSV} variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          )}
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'registrations' ? (
            <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Total Registrations</CardDescription>
                <CardTitle className="text-2xl">{stats.total}</CardTitle>
              </CardHeader>
              <CardContent>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Vendor Stalls</CardDescription>
                <CardTitle className="text-2xl">{stats.vendorStall}</CardTitle>
              </CardHeader>
              <CardContent>
                <Store className="h-4 w-4 text-blue-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Award Nominations</CardDescription>
                <CardTitle className="text-2xl">{stats.award}</CardTitle>
              </CardHeader>
              <CardContent>
                <Award className="h-4 w-4 text-yellow-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">Academic Showcase</CardDescription>
                <CardTitle className="text-2xl">{stats.academicShowcase}</CardTitle>
              </CardHeader>
              <CardContent>
                <GraduationCap className="h-4 w-4 text-green-600" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs">VIP Visitors</CardDescription>
                <CardTitle className="text-2xl">{stats.vipVisitor}</CardTitle>
              </CardHeader>
              <CardContent>
                <Crown className="h-4 w-4 text-purple-600" />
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
                    placeholder="Search by name, email, or organization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={filterType === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('all')}
                  >
                    All
                  </Button>
                  <Button
                    variant={filterType === 'vendor-stall' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('vendor-stall')}
                  >
                    Vendor Stall
                  </Button>
                  <Button
                    variant={filterType === 'award' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('award')}
                  >
                    Award
                  </Button>
                  <Button
                    variant={filterType === 'academic-showcase' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('academic-showcase')}
                  >
                    Academic
                  </Button>
                  <Button
                    variant={filterType === 'vip-visitor-pass' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('vip-visitor-pass')}
                  >
                    VIP
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredRegistrations.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-1">No registrations found</h3>
                  <p className="text-sm text-muted-foreground">
                    {searchTerm || filterType !== 'all' 
                      ? 'Try adjusting your filters or search term'
                      : 'Registrations will appear here once people start signing up'}
                  </p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Organization</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Interest</TableHead>
                        <TableHead>Registered</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRegistrations.map((registration) => {
                        const Icon = interestIcons[registration.interestedIn as keyof typeof interestIcons];
                        return (
                          <TableRow key={registration.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{registration.name}</p>
                                <p className="text-xs text-muted-foreground">{registration.designation}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <p className="text-sm">{registration.organization}</p>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-1 text-xs">
                                  <Mail className="h-3 w-3 text-muted-foreground" />
                                  <a href={`mailto:${registration.email}`} className="text-primary hover:underline">
                                    {registration.email}
                                  </a>
                                </div>
                                <div className="flex items-center gap-1 text-xs">
                                  <Phone className="h-3 w-3 text-muted-foreground" />
                                  <a href={`tel:${registration.phone}`} className="text-primary hover:underline">
                                    {registration.phone}
                                  </a>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant="outline"
                                className={interestColors[registration.interestedIn as keyof typeof interestColors]}
                              >
                                {Icon && <Icon className="h-3 w-3 mr-1" />}
                                {interestLabels[registration.interestedIn as keyof typeof interestLabels] || registration.interestedIn}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <p className="text-xs text-muted-foreground">
                                {new Date(registration.createdAt).toLocaleDateString()}
                              </p>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => handleDelete(registration.id)}
                                    className="text-red-600"
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
            </>
          ) : (
            <>
              {/* Analytics Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">Total CTA Clicks</CardDescription>
                    <CardTitle className="text-2xl">{analyticsEvents.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">Hero Section Clicks</CardDescription>
                    <CardTitle className="text-2xl">
                      {analyticsEvents.filter(e => e.metadata?.section === 'hero').length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">Why Exhibit Clicks</CardDescription>
                    <CardTitle className="text-2xl">
                      {analyticsEvents.filter(e => e.metadata?.section === 'why_exhibit').length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Store className="h-4 w-4 text-green-600" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">Unique Sessions</CardDescription>
                    <CardTitle className="text-2xl">
                      {new Set(analyticsEvents.map(e => e.sessionId)).size}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Users className="h-4 w-4 text-purple-600" />
                  </CardContent>
                </Card>
              </div>

              {/* Analytics Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent CTA Clicks</CardTitle>
                  <CardDescription>
                    Detailed view of all CTA button interactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoadingAnalytics ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  ) : analyticsEvents.length === 0 ? (
                    <div className="text-center py-12">
                      <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                      <h3 className="text-lg font-semibold mb-1">No analytics data yet</h3>
                      <p className="text-sm text-muted-foreground">
                        CTA click events will appear here as users interact with the site
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Button</TableHead>
                            <TableHead>Section</TableHead>
                            <TableHead>Page</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Session ID</TableHead>
                            <TableHead>Timestamp</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {analyticsEvents.slice(0, 100).map((event) => (
                            <TableRow key={event.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-sm">{event.metadata?.button_text || 'N/A'}</p>
                                  <p className="text-xs text-muted-foreground">{event.metadata?.button_id || 'N/A'}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline">
                                  {event.metadata?.section || 'unknown'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <p className="text-sm">{event.pathname || '/'}</p>
                              </TableCell>
                              <TableCell>
                                <p className="text-xs">{event.userEmail || event.userId || 'Anonymous'}</p>
                              </TableCell>
                              <TableCell>
                                <p className="text-xs font-mono">{event.sessionId.substring(0, 8)}...</p>
                              </TableCell>
                              <TableCell>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(event.timestamp).toLocaleString()}
                                </p>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
