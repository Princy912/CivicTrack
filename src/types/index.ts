export interface IssueReport {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  priority: Priority;
  status: IssueStatus;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  videos: string[];
  audioUrl?: string;
  citizenId: string;
  assignedTo?: string;
  assignedDepartment?: string;
  createdAt: Date;
  updatedAt: Date;
  upvotes: number;
  upvotedBy: string[];
  aiConfidence?: number;
  estimatedResolutionTime?: number;
}

export interface Citizen {
  id: string;
  name: string;
  phone: string;
  email?: string;
  reputation: number;
  points: number;
  badges: Badge[];
  reportsSubmitted: number;
  accurateReports: number;
  createdAt: Date;
  streak: number;
  lastReportDate?: Date;
  referrals: number;
  communityEngagement: number;
  achievements: Achievement[];
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  department: string;
  permissions: Permission[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  category: BadgeCategory;
  rarity: BadgeRarity;
  points: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  progress: number;
  target: number;
  completed: boolean;
  category: BadgeCategory;
  rarity: BadgeRarity;
  points: number;
  unlockedAt?: Date;
}

export type IssueCategory =
  // Infrastructure
  | "pothole"
  | "broken_streetlight"
  | "damaged_footpath"
  | "faulty_traffic_signal"
  | "encroachment"
  | "broken_signage"
  // Sanitation & Waste
  | "overflowing_garbage"
  | "illegal_dumping"
  | "waste_collection"
  | "open_drains"
  | "dead_animal"
  // Water & Drainage
  | "waterlogging"
  | "burst_water_pipe"
  | "contaminated_water"
  | "low_water_pressure"
  | "blocked_drains"
  // Parks & Environment
  | "damaged_park_equipment"
  | "unmaintained_parks"
  | "tree_cutting"
  | "air_noise_pollution"
  | "stray_animals"
  // Safety & Public Order
  | "broken_cctv"
  | "poor_street_lighting"
  | "illegal_parking"
  | "open_manholes"
  | "vandalism"
  // Health & Public Services
  | "mosquito_control"
  | "unhygienic_toilets"
  | "broken_toilets"
  | "biomedical_waste"
  | "animal_menace"
  // Transport & Mobility
  | "broken_bus_shelter"
  | "poor_transport"
  | "footpath_encroachment"
  | "traffic_congestion"
  | "other";

export type Priority = "low" | "medium" | "high" | "critical";

export type IssueStatus =
  | "submitted"
  | "acknowledged"
  | "in_progress"
  | "resolved"
  | "rejected";

export type AdminRole =
  | "super_admin"
  | "department_head"
  | "staff";

export type Permission =
  | "view_all"
  | "assign_tasks"
  | "update_status"
  | "delete_reports"
  | "manage_users";

export type BadgeCategory =
  | "reporter"
  | "accuracy"
  | "engagement"
  | "special";

export type BadgeRarity =
  | "common"
  | "rare"
  | "epic"
  | "legendary";

export interface AnalyticsData {
  totalReports: number;
  resolvedReports: number;
  avgResolutionTime: number;
  categoryBreakdown: Record<IssueCategory, number>;
  priorityBreakdown: Record<Priority, number>;
  monthlyTrends: {
    month: string;
    reports: number;
    resolved: number;
  }[];
  heatmapData: {
    lat: number;
    lng: number;
    intensity: number;
  }[];
  topCitizens: {
    id: string;
    name: string;
    reports: number;
    reputation: number;
  }[];
}

export interface NotificationSettings {
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
  statusUpdates: boolean;
  newReportsInArea: boolean;
}

export interface OfflineReport {
  id: string;
  data: Omit<IssueReport, "id" | "createdAt" | "updatedAt">;
  timestamp: Date;
  synced: boolean;
}