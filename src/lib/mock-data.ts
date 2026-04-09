// Mock data - clean/empty state for production demo

export const mockSalesData = {
  last24h: { gross: 0, net: 0 },
  last7d: { gross: 0, net: 0 },
  last30d: { gross: 0, net: 0 },
  sinceLastPayment: { gross: 0, net: 0 },
  lifetime: { gross: 0, net: 0 },
};

export const mockPerformanceMetrics = {
  freePlayerConversion: { rate: 0, total: 0 },
  playerReactivation: { rate: 0, total: 0 },
  avgLTV: 0,
  avgRetentionDays: 0,
  roas: 0,
  payingRate: 0,
};

export const mockRevenueChart: { date: string; grossRevenue: number; netRevenue: number }[] = [];

export const mockSalesHistory: { sku: string; unitsSold: number; gross: number; net: number }[] = [];

export const mockTopCreators: {
  id: string;
  name: string;
  avatar: string | null;
  platforms: Record<string, string>;
  earnings: number;
  sales: number;
  followers: number;
  region: string;
  language: string;
}[] = [];

export const mockPrograms: {
  id: string;
  gameName: string;
  gameLogo: string | null;
  description: string;
  commissionRate: number;
  status: "ACTIVE" | "PAUSED" | "ARCHIVED";
  creatorsCount: number;
  totalSales: number;
  createdAt: string;
}[] = [];

export const mockCampaigns: {
  id: string;
  programName: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  bonusRate: number;
  status: "ACTIVE" | "DRAFT" | "PAUSED" | "ENDED";
  creatorsInvited: number;
  creatorsJoined: number;
  totalSales: number;
}[] = [];

export const mockContentInsights: {
  id: string;
  creator: string;
  platform: string;
  title: string;
  url: string;
  views: number;
  likes: number;
  comments: number;
  revenue: number;
  publishedAt: string;
}[] = [];

export const mockPayments: {
  id: string;
  period: string;
  creatorPayouts: number;
  serviceFee: number;
  cpsAmount: number;
  totalBilled: number;
  status: "PAID" | "DRAFT" | "SENT" | "OVERDUE";
}[] = [];

export const mockCreatorDashboard = {
  totalEarnings: 0,
  pendingEarnings: 0,
  activeCodes: 0,
  totalSales: 0,
  thisMonthEarnings: 0,
  lastMonthEarnings: 0,
};

export const mockCreatorCodes: {
  id: string;
  code: string;
  gameName: string;
  status: "ACTIVE" | "PAUSED" | "EXPIRED";
  totalSales: number;
  totalEarnings: number;
  createdAt: string;
}[] = [];

export const mockCreatorEarnings: {
  id: string;
  date: string;
  gameName: string;
  sku: string;
  amount: number;
  status: "PENDING" | "PAID";
}[] = [];

export const mockAvailablePrograms: {
  id: string;
  gameName: string;
  publisher: string;
  description: string;
  commissionRate: number;
  creatorsCount: number;
  status: "OPEN";
}[] = [];

export const mockAdminStats = {
  totalClients: 0,
  activeClients: 0,
  totalCreators: 0,
  approvedCreators: 0,
  pendingCreators: 0,
  rejectedCreators: 0,
  totalRevenue: 0,
  monthlyRevenue: 0,
  totalServiceFees: 0,
  totalCPS: 0,
};

export const mockAdminClients: {
  id: string;
  name: string;
  games: string[];
  creatorsCount: number;
  totalSpend: number;
  status: "ACTIVE" | "PAUSED";
  joinedAt: string;
}[] = [];
