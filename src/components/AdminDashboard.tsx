import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { 
  MapPin, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  TrendingUp,
  Users,
  BarChart3,
  Map,
  Bell,
  Settings,
  Brain,
  Zap,
  Target,
  Award
} from 'lucide-react';
import { IssueReport, AnalyticsData, Admin, IssueCategory } from '../types';
import { mockBackend } from '../services/mockBackend';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { IntegrationHub } from './IntegrationHub';
import { AdminMapView } from './AdminMapView';
import { NotificationSystem } from './NotificationSystem';

interface AdminDashboardProps {
  onSwitchToCitizen: () => void;
}

export function AdminDashboard({ onSwitchToCitizen }: AdminDashboardProps) {
  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(null);
  const [allReports, setAllReports] = useState<IssueReport[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedReport, setSelectedReport] = useState<IssueReport | null>(null);
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all',
    priority: 'all',
    search: ''
  });

  useEffect(() => {
    // Auto-login demo admin
    mockBackend.loginAdmin('sarah@citycouncil.gov', 'password').then(setCurrentAdmin);
    loadData();
  }, []);

  const loadData = async () => {
    const reports = await mockBackend.getReports();
    const analyticsData = await mockBackend.getAnalytics();
    setAllReports(reports);
    setAnalytics(analyticsData);
  };

  const filteredReports = allReports.filter(report => {
    if (filters.category && filters.category !== 'all' && report.category !== filters.category) return false;
    if (filters.status && filters.status !== 'all' && report.status !== filters.status) return false;
    if (filters.priority && filters.priority !== 'all' && report.priority !== filters.priority) return false;
    if (filters.search && !report.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const handleStatusUpdate = async (reportId: string, newStatus: string) => {
    try {
      await mockBackend.updateReportStatus(reportId, newStatus, currentAdmin?.id);
      loadData();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-blue-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'bg-blue-500';
      case 'acknowledged': return 'bg-yellow-500';
      case 'in_progress': return 'bg-orange-500';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const categoryColors = {
    pothole: '#8B5CF6',
    garbage: '#F59E0B',
    streetlight: '#10B981',
    water_leak: '#3B82F6',
    traffic_signal: '#EF4444',
    other: '#6B7280'
  };

  if (!currentAdmin || !analytics) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded bg-blue-600 flex items-center justify-center">
              <span className="text-white">🏛️</span>
            </div>
            <div>
              <h1 className="text-xl text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">{currentAdmin.name} - {currentAdmin.department}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NotificationSystem userType="admin" />
            <Button variant="outline" size="sm" onClick={onSwitchToCitizen}>
              Citizen View
            </Button>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 max-w-4xl">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="ai">AI Tools</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Reports</p>
                      <p className="text-2xl">{analytics.totalReports}</p>
                    </div>
                    <BarChart3 className="size-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Resolved</p>
                      <p className="text-2xl">{analytics.resolvedReports}</p>
                    </div>
                    <CheckCircle className="size-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg Resolution</p>
                      <p className="text-2xl">{analytics.avgResolutionTime}d</p>
                    </div>
                    <Clock className="size-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Citizens</p>
                      <p className="text-2xl">{analytics.topCitizens.length}</p>
                    </div>
                    <Users className="size-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allReports.slice(0, 5).map(report => (
                    <div key={report.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center gap-4">
                        <div className="size-12 rounded bg-gray-100 flex items-center justify-center">
                          <MapPin className="size-6 text-gray-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{report.title}</h4>
                          <p className="text-sm text-gray-600">{report.location.address}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={`${getPriorityColor(report.priority)} text-white`}>
                              {report.priority}
                            </Badge>
                            <Badge variant="outline">{report.category}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getStatusColor(report.status)} text-white`}>
                          {report.status.replace('_', ' ')}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedReport(report)}
                        >
                          <Eye className="size-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="size-5 text-purple-500" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-purple-50 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="size-5 text-purple-600" />
                      <span className="font-medium">Smart Prioritization</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      3 high-priority issues detected in highway areas requiring immediate attention.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="size-5 text-blue-600" />
                      <span className="font-medium">Trend Analysis</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      25% increase in garbage reports in Zone 3. Consider additional cleaning staff.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="size-5 text-green-600" />
                      <span className="font-medium">Auto-categorization</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      94% accuracy in automatic issue classification from citizen photos.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6 mt-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <Input
                    placeholder="Search reports..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  />
                  <Select 
                    value={filters.category} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, category: value === "all" ? "" : value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="pothole">Pothole</SelectItem>
                      <SelectItem value="garbage">Garbage</SelectItem>
                      <SelectItem value="streetlight">Street Light</SelectItem>
                      <SelectItem value="water_leak">Water Leak</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select 
                    value={filters.status} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, status: value === "all" ? "" : value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="submitted">Submitted</SelectItem>
                      <SelectItem value="acknowledged">Acknowledged</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select 
                    value={filters.priority} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, priority: value === "all" ? "" : value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="size-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Reports Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.map(report => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {report.images[0] && (
                              <ImageWithFallback
                                src={report.images[0]}
                                alt="Report"
                                className="size-10 object-cover rounded"
                              />
                            )}
                            <div>
                              <p className="font-medium">{report.title}</p>
                              <p className="text-sm text-gray-500">
                                {report.description.slice(0, 50)}...
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{report.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${getPriorityColor(report.priority)} text-white`}>
                            {report.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select 
                            value={report.status}
                            onValueChange={(value) => handleStatusUpdate(report.id, value)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="submitted">Submitted</SelectItem>
                              <SelectItem value="acknowledged">Acknowledged</SelectItem>
                              <SelectItem value="in_progress">In Progress</SelectItem>
                              <SelectItem value="resolved">Resolved</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="max-w-32">
                          <p className="text-sm truncate">{report.location.address}</p>
                        </TableCell>
                        <TableCell>
                          {new Date(report.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedReport(report)}
                          >
                            <Eye className="size-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="map" className="space-y-6 mt-6">
            <AdminMapView 
              reports={allReports}
              onReportSelect={setSelectedReport}
              selectedReport={selectedReport}
            />

            {/* Heatmap Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Issue Hotspots</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded border-l-4 border-red-500">
                      <div>
                        <span className="font-medium">MG Road Area</span>
                        <p className="text-sm text-gray-600">15 active issues</p>
                      </div>
                      <Badge className="bg-red-500 text-white">High Activity</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded border-l-4 border-orange-500">
                      <div>
                        <span className="font-medium">Indiranagar</span>
                        <p className="text-sm text-gray-600">8 active issues</p>
                      </div>
                      <Badge className="bg-orange-500 text-white">Medium Activity</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-50 rounded border-l-4 border-yellow-500">
                      <div>
                        <span className="font-medium">Koramangala</span>
                        <p className="text-sm text-gray-600">5 active issues</p>
                      </div>
                      <Badge className="bg-yellow-500 text-white">Medium Activity</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded border-l-4 border-green-500">
                      <div>
                        <span className="font-medium">Whitefield</span>
                        <p className="text-sm text-gray-600">2 active issues</p>
                      </div>
                      <Badge className="bg-green-500 text-white">Low Activity</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department Workload</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Roads & Infrastructure</span>
                        <span className="text-sm text-orange-600">15 active</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Waste Management</span>
                        <span className="text-sm text-blue-600">8 active</span>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Utilities</span>
                        <span className="text-sm text-green-600">5 active</span>
                      </div>
                      <Progress value={25} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Traffic Management</span>
                        <span className="text-sm text-purple-600">3 active</span>
                      </div>
                      <Progress value={15} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="size-5 text-blue-500" />
                    Geographic Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Central Zone</span>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">North Zone</span>
                      <span className="text-sm font-medium">28%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">South Zone</span>
                      <span className="text-sm font-medium">18%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">East Zone</span>
                      <span className="text-sm font-medium">9%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="size-5 text-orange-500" />
                    Response Times by Area
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">MG Road</span>
                      <span className="text-sm font-medium text-green-600">1.2 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Indiranagar</span>
                      <span className="text-sm font-medium text-yellow-600">2.1 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Koramangala</span>
                      <span className="text-sm font-medium text-orange-600">3.5 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Whitefield</span>
                      <span className="text-sm font-medium text-red-600">5.2 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-green-500" />
                    Map Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="p-2 bg-blue-50 rounded">
                      <span className="font-medium">Cluster Alert:</span> High concentration of pothole reports near main highway junction.
                    </div>
                    <div className="p-2 bg-yellow-50 rounded">
                      <span className="font-medium">Pattern:</span> Garbage issues increase 300m around market areas.
                    </div>
                    <div className="p-2 bg-green-50 rounded">
                      <span className="font-medium">Success:</span> Street light issues reduced 80% after recent maintenance.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Issues by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(analytics.categoryBreakdown).map(([category, count]) => ({
                          name: category.replace('_', ' '),
                          value: count,
                          color: categoryColors[category as IssueCategory] || '#6B7280'
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(analytics.categoryBreakdown).map(([category], index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={categoryColors[category as IssueCategory] || '#6B7280'} 
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={analytics.monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="reports" stroke="#8884d8" strokeWidth={2} />
                      <Line type="monotone" dataKey="resolved" stroke="#82ca9d" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Priority Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Priority Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.entries(analytics.priorityBreakdown).map(([priority, count]) => ({
                      priority: priority.charAt(0).toUpperCase() + priority.slice(1),
                      count
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="priority" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Top Citizens */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Contributors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analytics.topCitizens.map((citizen, index) => (
                      <div key={citizen.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{citizen.name}</p>
                            <p className="text-sm text-gray-600">{citizen.reports} reports</p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {citizen.reputation} reputation
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* AI Categorization */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="size-5 text-purple-500" />
                    AI Categorization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Auto-detection Accuracy</span>
                        <span className="text-green-600">94%</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        AI successfully categorizes issues from photos with high confidence
                      </div>
                    </div>
                    <div className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Smart Prioritization</span>
                        <Zap className="size-5 text-yellow-500" />
                      </div>
                      <div className="text-sm text-gray-600">
                        Automatically assigns priority based on location and severity
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Smart Routing */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="size-5 text-blue-500" />
                    Smart Routing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Auto-assignment</span>
                        <CheckCircle className="size-5 text-green-500" />
                      </div>
                      <div className="text-sm text-gray-600">
                        Routes issues to appropriate departments based on workload
                      </div>
                    </div>
                    <div className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Escalation Rules</span>
                        <AlertTriangle className="size-5 text-orange-500" />
                      </div>
                      <div className="text-sm text-gray-600">
                        Automatically escalates unresolved issues after 5 days
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Predictive Analytics */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-green-500" />
                    Predictive Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded">
                      <h4 className="font-medium mb-2">Maintenance Prediction</h4>
                      <p className="text-sm text-gray-600">
                        Zone 3 likely to need additional street light maintenance in next 2 weeks based on pattern analysis.
                      </p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded">
                      <h4 className="font-medium mb-2">Resource Allocation</h4>
                      <p className="text-sm text-gray-600">
                        Garbage collection frequency should be increased by 30% in high-activity areas.
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded">
                      <h4 className="font-medium mb-2">Seasonal Trends</h4>
                      <p className="text-sm text-gray-600">
                        Pothole reports typically increase by 40% during monsoon season. Prepare resources accordingly.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6 mt-6">
            <IntegrationHub />
          </TabsContent>

        </Tabs>
      </div>

      {/* Report Detail Dialog */}
      {selectedReport && (
        <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedReport.title}</DialogTitle>
              <DialogDescription>
                View and manage report details, update status, and assign to departments.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <p className="text-sm text-gray-600">{selectedReport.category}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Priority</label>
                  <Badge className={`${getPriorityColor(selectedReport.priority)} text-white`}>
                    {selectedReport.priority}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Badge className={`${getStatusColor(selectedReport.status)} text-white`}>
                    {selectedReport.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium">AI Confidence</label>
                  <p className="text-sm text-gray-600">{(selectedReport.aiConfidence || 0) * 100}%</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Description</label>
                <p className="text-sm text-gray-600">{selectedReport.description}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium">Location</label>
                <p className="text-sm text-gray-600">{selectedReport.location.address}</p>
              </div>
              
              {selectedReport.images.length > 0 && (
                <div>
                  <label className="text-sm font-medium">Images</label>
                  <div className="flex gap-2 mt-2">
                    {selectedReport.images.map((image, index) => (
                      <ImageWithFallback
                        key={index}
                        src={image}
                        alt="Report"
                        className="size-20 object-cover rounded border"
                      />
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button onClick={() => handleStatusUpdate(selectedReport.id, 'acknowledged')}>
                  Acknowledge
                </Button>
                <Button onClick={() => handleStatusUpdate(selectedReport.id, 'in_progress')}>
                  Start Work
                </Button>
                <Button onClick={() => handleStatusUpdate(selectedReport.id, 'resolved')}>
                  Mark Resolved
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}