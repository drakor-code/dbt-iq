// Mock data for frontend-only mode

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalDebt: number;
  status: 'active' | 'inactive' | 'overdue';
  createdAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOwed: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface DashboardStats {
  totalClients: number;
  totalVendors: number;
  totalDebt: number;
  totalOwed: number;
  overdueClients: number;
  recentTransactions: number;
  clientDebts: {
    total: number;
    active: number;
    overdue: number;
  };
  vendorDebts: {
    total: number;
    active: number;
    overdue: number;
  };
  summary: {
    totalClients: number;
    totalVendors: number;
    totalDebt: number;
    totalOwed: number;
    totalReceivable: number;
    totalPayable: number;
    netPosition: number;
  };
}

// Mock data
export const mockClients: Client[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+966501234567',
    totalDebt: 15000,
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'فاطمة علي',
    email: 'fatima@example.com',
    phone: '+966507654321',
    totalDebt: 8500,
    status: 'overdue',
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '3',
    name: 'محمد السعيد',
    email: 'mohammed@example.com',
    phone: '+966509876543',
    totalDebt: 12000,
    status: 'active',
    createdAt: '2024-02-01T09:15:00Z',
  },
];

export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'شركة التوريدات المتقدمة',
    email: 'info@advanced-supplies.com',
    phone: '+966112345678',
    totalOwed: 25000,
    status: 'active',
    createdAt: '2024-01-10T08:00:00Z',
  },
  {
    id: '2',
    name: 'مؤسسة الخدمات التجارية',
    email: 'contact@business-services.com',
    phone: '+966118765432',
    totalOwed: 18500,
    status: 'active',
    createdAt: '2024-01-25T11:45:00Z',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalClients: mockClients.length,
  totalVendors: mockVendors.length,
  totalDebt: mockClients.reduce((sum, client) => sum + client.totalDebt, 0),
  totalOwed: mockVendors.reduce((sum, vendor) => sum + vendor.totalOwed, 0),
  overdueClients: mockClients.filter(client => client.status === 'overdue').length,
  recentTransactions: 12,
  clientDebts: {
    total: mockClients.reduce((sum, client) => sum + client.totalDebt, 0),
    active: mockClients.filter(client => client.status === 'active').length,
    overdue: mockClients.filter(client => client.status === 'overdue').length,
  },
  vendorDebts: {
    total: mockVendors.reduce((sum, vendor) => sum + vendor.totalOwed, 0),
    active: mockVendors.filter(vendor => vendor.status === 'active').length,
    overdue: 0, // No overdue vendors in current mock data
  },
  summary: {
    totalClients: mockClients.length,
    totalVendors: mockVendors.length,
    totalDebt: mockClients.reduce((sum, client) => sum + client.totalDebt, 0),
    totalOwed: mockVendors.reduce((sum, vendor) => sum + vendor.totalOwed, 0),
    totalReceivable: mockClients.reduce((sum, client) => sum + client.totalDebt, 0), // Money we should receive from clients
    totalPayable: mockVendors.reduce((sum, vendor) => sum + vendor.totalOwed, 0), // Money we owe to vendors
    netPosition: mockClients.reduce((sum, client) => sum + client.totalDebt, 0) - mockVendors.reduce((sum, vendor) => sum + vendor.totalOwed, 0), // Net financial position
  },
};

// Mock API functions
export const mockAPI = {
  getDashboard: () => Promise.resolve(mockDashboardStats),
  getClients: () => Promise.resolve(mockClients),
  getVendors: () => Promise.resolve(mockVendors),
  
  // Simulate API delay
  delay: (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms)),
};