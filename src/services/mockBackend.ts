import { IssueReport, Citizen, Admin, AnalyticsData, IssueCategory, Priority, Achievement } from '../types';

// Mock achievements
const MOCK_ACHIEVEMENTS = [
  {
    id: 'first-report',
    name: 'First Reporter',
    description: 'Submit your first civic report',
    icon: '🎯',
    progress: 0,
    target: 1,
    completed: false,
    category: 'reporter' as const,
    rarity: 'common' as const,
    points: 50
  },
  {
    id: 'eagle-eye',
    name: 'Eagle Eye',
    description: 'Submit 10 accurate reports',
    icon: '👁️',
    progress: 0,
    target: 10,
    completed: false,
    category: 'accuracy' as const,
    rarity: 'rare' as const,
    points: 200
  },
  {
    id: 'streak-master',
    name: 'Streak Master',
    description: 'Maintain a 7-day reporting streak',
    icon: '🔥',
    progress: 0,
    target: 7,
    completed: false,
    category: 'engagement' as const,
    rarity: 'epic' as const,
    points: 300
  },
  {
    id: 'community-hero',
    name: 'Community Hero',
    description: 'Get 100 upvotes on your reports',
    icon: '🦸',
    progress: 0,
    target: 100,
    completed: false,
    category: 'engagement' as const,
    rarity: 'legendary' as const,
    points: 500
  }
];

// Mock data for demonstration
const MOCK_CITIZENS: Citizen[] = [
  {
    id: 'citizen-1',
    name: 'Priya Sharma',
    phone: '+91-9876543210',
    email: 'priya@example.com',
    reputation: 95,
    points: 1250,
    badges: [],
    reportsSubmitted: 23,
    accurateReports: 21,
    createdAt: new Date('2024-01-15'),
    streak: 5,
    lastReportDate: new Date('2024-12-13'),
    referrals: 3,
    communityEngagement: 85,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: a.id === 'first-report' ? 1 : 0, completed: a.id === 'first-report' }))]
  },
  {
    id: 'citizen-2',
    name: 'Rajesh Kumar',
    phone: '+91-9876543211',
    reputation: 87,
    points: 890,
    badges: [],
    reportsSubmitted: 15,
    accurateReports: 13,
    createdAt: new Date('2024-02-20'),
    streak: 2,
    lastReportDate: new Date('2024-12-12'),
    referrals: 1,
    communityEngagement: 67,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-3',
    name: 'Anita Reddy',
    phone: '+91-9876543212',
    reputation: 78,
    points: 720,
    badges: [],
    reportsSubmitted: 12,
    accurateReports: 11,
    createdAt: new Date('2024-03-10'),
    streak: 3,
    lastReportDate: new Date('2024-12-11'),
    referrals: 2,
    communityEngagement: 58,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-4',
    name: 'Vikram Singh',
    phone: '+91-9876543213',
    reputation: 82,
    points: 950,
    badges: [],
    reportsSubmitted: 18,
    accurateReports: 16,
    createdAt: new Date('2024-02-05'),
    streak: 1,
    lastReportDate: new Date('2024-12-10'),
    referrals: 4,
    communityEngagement: 72,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-5',
    name: 'Meera Patel',
    phone: '+91-9876543214',
    reputation: 91,
    points: 1100,
    badges: [],
    reportsSubmitted: 20,
    accurateReports: 19,
    createdAt: new Date('2024-01-28'),
    streak: 7,
    lastReportDate: new Date('2024-12-13'),
    referrals: 5,
    communityEngagement: 88,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-6',
    name: 'Arjun Nair',
    phone: '+91-9876543215',
    reputation: 73,
    points: 580,
    badges: [],
    reportsSubmitted: 9,
    accurateReports: 7,
    createdAt: new Date('2024-04-12'),
    streak: 0,
    lastReportDate: new Date('2024-12-08'),
    referrals: 1,
    communityEngagement: 45,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-7',
    name: 'Deepika Gupta',
    phone: '+91-9876543216',
    reputation: 89,
    points: 1020,
    badges: [],
    reportsSubmitted: 17,
    accurateReports: 16,
    createdAt: new Date('2024-02-18'),
    streak: 4,
    lastReportDate: new Date('2024-12-11'),
    referrals: 3,
    communityEngagement: 76,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  },
  {
    id: 'citizen-8',
    name: 'Karthik Iyer',
    phone: '+91-9876543217',
    reputation: 65,
    points: 420,
    badges: [],
    reportsSubmitted: 6,
    accurateReports: 5,
    createdAt: new Date('2024-05-03'),
    streak: 1,
    lastReportDate: new Date('2024-12-09'),
    referrals: 0,
    communityEngagement: 32,
    achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ ...a, progress: 0, completed: false }))]
  }
];

const MOCK_ADMINS: Admin[] = [
  {
    id: 'admin-1',
    name: 'Sarah Wilson',
    email: 'sarah@citycouncil.gov',
    role: 'super_admin',
    department: 'Municipal Corporation',
    permissions: ['view_all', 'assign_tasks', 'update_status', 'delete_reports', 'manage_users']
  }
];

const MOCK_REPORTS: IssueReport[] = [
  {
    id: 'report-1',
    title: 'Large pothole on MG Road',
    description: 'Deep pothole causing traffic issues and vehicle damage',
    category: 'pothole',
    priority: 'high',
    status: 'in_progress',
    location: {
      lat: 12.9716,
      lng: 77.5946,
      address: 'MG Road, Bangalore, Karnataka'
    },
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'],
    videos: [],
    citizenId: 'citizen-1',
    assignedTo: 'admin-1',
    assignedDepartment: 'Roads & Infrastructure',
    createdAt: new Date('2024-12-10'),
    updatedAt: new Date('2024-12-12'),
    upvotes: 15,
    upvotedBy: ['citizen-2'],
    aiConfidence: 0.94,
    estimatedResolutionTime: 5
  },
  {
    id: 'report-2',
    title: 'Overflowing garbage bin',
    description: 'Garbage bin near bus stop is overflowing for 3 days',
    category: 'overflowing_garbage',
    priority: 'medium',
    status: 'acknowledged',
    location: {
      lat: 12.9352,
      lng: 77.6245,
      address: 'Indiranagar, Bangalore, Karnataka'
    },
    images: ['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400'],
    videos: [],
    citizenId: 'citizen-2',
    createdAt: new Date('2024-12-11'),
    updatedAt: new Date('2024-12-11'),
    upvotes: 8,
    upvotedBy: [],
    aiConfidence: 0.89
  },
  {
    id: 'report-3',
    title: 'Street light not working',
    description: 'Street light has been off for a week, making area unsafe at night',
    category: 'broken_streetlight',
    priority: 'medium',
    status: 'submitted',
    location: {
      lat: 12.9698,
      lng: 77.7500,
      address: 'Whitefield, Bangalore, Karnataka'
    },
    images: ['https://images.unsplash.com/photo-1544962503-4f6aedb09726?w=400'],
    videos: [],
    citizenId: 'citizen-1',
    createdAt: new Date('2024-12-13'),
    updatedAt: new Date('2024-12-13'),
    upvotes: 3,
    upvotedBy: [],
    aiConfidence: 0.92
  }
];

class MockBackendService {
  private reports: IssueReport[] = [];
  private citizens: Citizen[] = [];
  private admins: Admin[] = [];
  private currentUser: Citizen | Admin | null = null;

  constructor() {
    this.loadMockData();
  }

  private loadMockData() {
    const storedReports = localStorage.getItem('civic_reports');
    const storedCitizens = localStorage.getItem('civic_citizens');
    const storedAdmins = localStorage.getItem('civic_admins');

    this.reports = storedReports ? JSON.parse(storedReports) : MOCK_REPORTS;
    this.citizens = storedCitizens ? JSON.parse(storedCitizens) : MOCK_CITIZENS;
    this.admins = storedAdmins ? JSON.parse(storedAdmins) : MOCK_ADMINS;

    // Migrate existing citizens to have new properties
    this.citizens = this.citizens.map(citizen => ({
      ...citizen,
      streak: citizen.streak ?? 0,
      lastReportDate: citizen.lastReportDate ?? undefined,
      referrals: citizen.referrals ?? 0,
      communityEngagement: citizen.communityEngagement ?? 50,
      achievements: citizen.achievements ?? [...MOCK_ACHIEVEMENTS.map(a => ({ 
        ...a, 
        progress: 0, 
        completed: false 
      }))]
    }));

    // Migrate existing reports to have videos array
    this.reports = this.reports.map(report => ({
      ...report,
      videos: report.videos ?? []
    }));

    this.saveToStorage();
  }

  private saveToStorage() {
    localStorage.setItem('civic_reports', JSON.stringify(this.reports));
    localStorage.setItem('civic_citizens', JSON.stringify(this.citizens));
    localStorage.setItem('civic_admins', JSON.stringify(this.admins));
  }

  // Authentication
  async loginCitizen(phone: string): Promise<Citizen> {
    let citizen = this.citizens.find(c => c.phone === phone);
    if (!citizen) {
      citizen = {
        id: `citizen-${Date.now()}`,
        name: 'New User',
        phone,
        reputation: 50,
        points: 0,
        badges: [],
        reportsSubmitted: 0,
        accurateReports: 0,
        createdAt: new Date(),
        streak: 0,
        referrals: 0,
        communityEngagement: 0,
        achievements: [...MOCK_ACHIEVEMENTS.map(a => ({ 
          ...a, 
          progress: 0, 
          completed: false 
        }))]
      };
      this.citizens.push(citizen);
      this.saveToStorage();
    } else {
      // Ensure existing citizen has all required properties
      citizen = {
        ...citizen,
        streak: citizen.streak ?? 0,
        referrals: citizen.referrals ?? 0,
        communityEngagement: citizen.communityEngagement ?? 50,
        achievements: citizen.achievements ?? [...MOCK_ACHIEVEMENTS.map(a => ({ 
          ...a, 
          progress: 0, 
          completed: false 
        }))]
      };
    }
    this.currentUser = citizen;
    return citizen;
  }

  async loginAdmin(email: string, password: string): Promise<Admin> {
    const admin = this.admins.find(a => a.email === email);
    if (!admin) throw new Error('Invalid credentials');
    this.currentUser = admin;
    return admin;
  }

  getCurrentUser(): Citizen | Admin | null {
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
  }

  // Reports
  async submitReport(reportData: Omit<IssueReport, 'id' | 'createdAt' | 'updatedAt' | 'upvotes' | 'upvotedBy'>): Promise<IssueReport> {
    const report: IssueReport = {
      ...reportData,
      id: `report-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      upvotes: 0,
      upvotedBy: [],
      videos: reportData.videos || [],
      // Simulate AI categorization
      aiConfidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      priority: this.calculatePriority(reportData.category, reportData.description)
    };

    this.reports.push(report);
    
    // Update citizen stats and achievements
    const citizen = this.citizens.find(c => c.id === reportData.citizenId);
    if (citizen) {
      citizen.reportsSubmitted++;
      citizen.points += 10;
      citizen.lastReportDate = new Date();
      
      // Update streak
      this.updateStreak(citizen);
      
      // Check and update achievements
      this.updateAchievements(citizen);
    }

    this.saveToStorage();
    return report;
  }

  async updateReport(reportId: string, updates: Partial<IssueReport>): Promise<IssueReport> {
    const reportIndex = this.reports.findIndex(r => r.id === reportId);
    if (reportIndex === -1) throw new Error('Report not found');

    this.reports[reportIndex] = {
      ...this.reports[reportIndex],
      ...updates,
      updatedAt: new Date()
    };

    this.saveToStorage();
    return this.reports[reportIndex];
  }

  async deleteReport(reportId: string, citizenId: string): Promise<void> {
    const reportIndex = this.reports.findIndex(r => r.id === reportId && r.citizenId === citizenId);
    if (reportIndex === -1) throw new Error('Report not found or unauthorized');

    this.reports.splice(reportIndex, 1);
    
    // Update citizen stats
    const citizen = this.citizens.find(c => c.id === citizenId);
    if (citizen && citizen.reportsSubmitted > 0) {
      citizen.reportsSubmitted--;
      citizen.points = Math.max(0, citizen.points - 10);
    }

    this.saveToStorage();
  }

  private updateStreak(citizen: Citizen) {
    const today = new Date();
    const lastReport = citizen.lastReportDate;
    
    if (!lastReport) {
      citizen.streak = 1;
      return;
    }

    const daysDiff = Math.floor((today.getTime() - lastReport.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 1) {
      citizen.streak++;
    } else if (daysDiff > 1) {
      citizen.streak = 1;
    }
  }

  private updateAchievements(citizen: Citizen) {
    // First Reporter
    const firstReport = citizen.achievements.find(a => a.id === 'first-report');
    if (firstReport && !firstReport.completed && citizen.reportsSubmitted >= 1) {
      firstReport.progress = citizen.reportsSubmitted;
      firstReport.completed = true;
      firstReport.unlockedAt = new Date();
      citizen.points += firstReport.points;
    }

    // Eagle Eye (accurate reports)
    const eagleEye = citizen.achievements.find(a => a.id === 'eagle-eye');
    if (eagleEye && !eagleEye.completed) {
      eagleEye.progress = citizen.accurateReports;
      if (citizen.accurateReports >= 10) {
        eagleEye.completed = true;
        eagleEye.unlockedAt = new Date();
        citizen.points += eagleEye.points;
      }
    }

    // Streak Master
    const streakMaster = citizen.achievements.find(a => a.id === 'streak-master');
    if (streakMaster && !streakMaster.completed) {
      streakMaster.progress = citizen.streak;
      if (citizen.streak >= 7) {
        streakMaster.completed = true;
        streakMaster.unlockedAt = new Date();
        citizen.points += streakMaster.points;
      }
    }

    // Community Hero (upvotes)
    const communityHero = citizen.achievements.find(a => a.id === 'community-hero');
    if (communityHero && !communityHero.completed) {
      const totalUpvotes = this.reports
        .filter(r => r.citizenId === citizen.id)
        .reduce((sum, r) => sum + r.upvotes, 0);
      
      communityHero.progress = totalUpvotes;
      if (totalUpvotes >= 100) {
        communityHero.completed = true;
        communityHero.unlockedAt = new Date();
        citizen.points += communityHero.points;
      }
    }
  }

  async getLeaderboard(): Promise<Citizen[]> {
    return this.citizens
      .sort((a, b) => b.points - a.points)
      .slice(0, 10);
  }

  private calculatePriority(category: IssueCategory, description: string): Priority {
    const highPriorityKeywords = ['highway', 'main road', 'emergency', 'dangerous', 'urgent'];
    const mediumPriorityKeywords = ['busy', 'traffic', 'safety'];
    
    const descLower = description.toLowerCase();
    
    if (highPriorityKeywords.some(keyword => descLower.includes(keyword))) {
      return 'high';
    }
    if (mediumPriorityKeywords.some(keyword => descLower.includes(keyword))) {
      return 'medium';
    }
    
    // Category-based priority
    if (category === 'pothole' && descLower.includes('large')) return 'high';
    if (category === 'burst_water_pipe' || category === 'waterlogging') return 'high';
    if (category === 'faulty_traffic_signal' || category === 'open_manholes') return 'high';
    if (category === 'broken_cctv' || category === 'poor_street_lighting') return 'medium';
    
    return 'medium';
  }

  async getReports(filters?: { category?: IssueCategory; status?: string; citizenId?: string }): Promise<IssueReport[]> {
    let filteredReports = [...this.reports];

    if (filters?.category) {
      filteredReports = filteredReports.filter(r => r.category === filters.category);
    }
    if (filters?.status) {
      filteredReports = filteredReports.filter(r => r.status === filters.status);
    }
    if (filters?.citizenId) {
      filteredReports = filteredReports.filter(r => r.citizenId === filters.citizenId);
    }

    return filteredReports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async updateReportStatus(reportId: string, status: string, assignedTo?: string): Promise<IssueReport> {
    const report = this.reports.find(r => r.id === reportId);
    if (!report) throw new Error('Report not found');

    report.status = status as any;
    report.updatedAt = new Date();
    if (assignedTo) report.assignedTo = assignedTo;

    this.saveToStorage();
    return report;
  }

  async upvoteReport(reportId: string, citizenId: string): Promise<IssueReport> {
    const report = this.reports.find(r => r.id === reportId);
    if (!report) throw new Error('Report not found');

    if (!report.upvotedBy.includes(citizenId)) {
      report.upvotedBy.push(citizenId);
      report.upvotes++;
      
      // Award points to reporter
      const reporter = this.citizens.find(c => c.id === report.citizenId);
      if (reporter) {
        reporter.points += 2;
        reporter.reputation += 1;
      }
    }

    this.saveToStorage();
    return report;
  }

  // Analytics
  async getAnalytics(): Promise<AnalyticsData> {
    const totalReports = this.reports.length;
    const resolvedReports = this.reports.filter(r => r.status === 'resolved').length;
    
    const categoryBreakdown = this.reports.reduce((acc, report) => {
      acc[report.category] = (acc[report.category] || 0) + 1;
      return acc;
    }, {} as Record<IssueCategory, number>);

    const priorityBreakdown = this.reports.reduce((acc, report) => {
      acc[report.priority] = (acc[report.priority] || 0) + 1;
      return acc;
    }, {} as Record<Priority, number>);

    // Generate mock monthly trends
    const monthlyTrends = [
      { month: 'Jan', reports: 45, resolved: 38 },
      { month: 'Feb', reports: 52, resolved: 41 },
      { month: 'Mar', reports: 38, resolved: 35 },
      { month: 'Apr', reports: 61, resolved: 48 },
      { month: 'May', reports: 55, resolved: 52 },
      { month: 'Jun', reports: 67, resolved: 58 }
    ];

    // Generate heatmap data
    const heatmapData = this.reports.map(report => ({
      lat: report.location.lat + (Math.random() - 0.5) * 0.01,
      lng: report.location.lng + (Math.random() - 0.5) * 0.01,
      intensity: report.upvotes + 1
    }));

    const topCitizens = this.citizens
      .sort((a, b) => b.reputation - a.reputation)
      .slice(0, 5)
      .map(citizen => ({
        id: citizen.id,
        name: citizen.name,
        reports: citizen.reportsSubmitted,
        reputation: citizen.reputation
      }));

    return {
      totalReports,
      resolvedReports,
      avgResolutionTime: 4.2, // days
      categoryBreakdown,
      priorityBreakdown,
      monthlyTrends,
      heatmapData,
      topCitizens
    };
  }

  // Simulate AI categorization
  async categorizeIssue(imageUrl: string, description: string): Promise<{ category: IssueCategory; confidence: number }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple keyword-based categorization simulation
    const descLower = description.toLowerCase();
    
    if (descLower.includes('pothole') || descLower.includes('road') || descLower.includes('crack')) {
      return { category: 'pothole', confidence: 0.92 };
    }
    if (descLower.includes('garbage') || descLower.includes('trash') || descLower.includes('waste')) {
      return { category: 'overflowing_garbage', confidence: 0.89 };
    }
    if (descLower.includes('light') || descLower.includes('lamp') || descLower.includes('dark')) {
      return { category: 'broken_streetlight', confidence: 0.85 };
    }
    if (descLower.includes('water') || descLower.includes('leak') || descLower.includes('pipe')) {
      return { category: 'burst_water_pipe', confidence: 0.88 };
    }
    if (descLower.includes('drainage') || descLower.includes('flood') || descLower.includes('waterlog')) {
      return { category: 'waterlogging', confidence: 0.87 };
    }
    if (descLower.includes('toilet') || descLower.includes('bathroom')) {
      return { category: 'broken_toilets', confidence: 0.86 };
    }
    if (descLower.includes('traffic') || descLower.includes('signal')) {
      return { category: 'faulty_traffic_signal', confidence: 0.84 };
    }
    
    return { category: 'other', confidence: 0.60 };
  }

  // Offline support
  saveOfflineReport(reportData: any) {
    const offlineReports = JSON.parse(localStorage.getItem('offline_reports') || '[]');
    offlineReports.push({
      id: `offline-${Date.now()}`,
      data: reportData,
      timestamp: new Date(),
      synced: false
    });
    localStorage.setItem('offline_reports', JSON.stringify(offlineReports));
  }

  async syncOfflineReports() {
    const offlineReports = JSON.parse(localStorage.getItem('offline_reports') || '[]');
    const unsynced = offlineReports.filter((r: any) => !r.synced);
    
    for (const report of unsynced) {
      try {
        await this.submitReport(report.data);
        report.synced = true;
      } catch (error) {
        console.error('Failed to sync report:', error);
      }
    }
    
    localStorage.setItem('offline_reports', JSON.stringify(offlineReports));
    return unsynced.length;
  }
}

export const mockBackend = new MockBackendService();