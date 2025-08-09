// Mock store for CRUD operations when backend is not available
import { Client, Vendor } from './api';

// Mock dashboard data with Iraqi currency
export const mockDashboardData = {
  data: {
    clientDebts: {
      total: 25500000, // 25.5 million IQD
      paid: 15000000,  // 15 million IQD
      active: 8,
      overdue: 3
    },
    vendorDebts: {
      total: 7500000,  // 7.5 million IQD
      paid: 5000000,   // 5 million IQD
      active: 5,
      overdue: 2
    },
    summary: {
      totalReceivable: 25500000,
      totalPayable: 7500000,
      netPosition: 18000000,  // 18 million IQD profit
      totalActive: 13,
      totalOverdue: 5
    }
  }
};

// Mock data with Iraqi context
export const mockClients: Client[] = [
  {
    id: '1',
    name: 'أحمد محمد علي',
    email: 'ahmed@example.com',
    phone: '07901234567',
    address: 'بغداد - الكرادة - شارع الأطباء',
    company: 'شركة النور للتجارة',
    notes: 'زبون مميز',
    totalDebt: 5000000, // 5 million IQD
    activeDebts: 2,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'فاطمة علي حسن',
    email: 'fatima@example.com',
    phone: '07801234567',
    address: 'البصرة - العشار - منطقة الكورنيش',
    company: 'مؤسسة الأمل التجارية',
    notes: 'دفعات منتظمة',
    totalDebt: 8500000, // 8.5 million IQD
    activeDebts: 3,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: '3',
    name: 'محمد سالم جاسم',
    email: 'mohammed@example.com',
    phone: '07701234567',
    address: 'أربيل - المركز - حي الأندلس',
    company: 'مكتب الرافدين للخدمات',
    notes: 'يحتاج متابعة',
    totalDebt: 12000000, // 12 million IQD
    activeDebts: 1,
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z'
  }
];

export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'علي حسن محمود',
    email: 'ali@vendor.com',
    phone: '07601234567',
    address: 'الموصل - الجامعة - شارع الكندي',
    company: 'شركة دجلة للتوريدات',
    notes: 'مورد أساسي',
    totalDebt: 3000000, // 3 million IQD
    activeDebts: 1,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-12T10:00:00Z'
  },
  {
    id: '2',
    name: 'سارة أحمد كريم',
    email: 'sara@vendor.com',
    phone: '07501234567',
    address: 'النجف - المركز - حي الجامعة',
    company: 'مكتب الفرات للخدمات',
    notes: 'خدمات ممتازة',
    totalDebt: 4500000, // 4.5 million IQD
    activeDebts: 2,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-08T10:00:00Z'
  }
];

// Mock store class
class MockStore {
  private clients: Client[] = [...mockClients];
  private vendors: Vendor[] = [...mockVendors];

  // Clients CRUD
  getClients() {
    return { data: this.clients, pagination: { total: this.clients.length, page: 1, limit: 10 } };
  }

  addClient(clientData: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) {
    const newClient: Client = {
      ...clientData,
      id: (this.clients.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.clients.push(newClient);
    return { data: newClient, success: true, message: 'تم إضافة الزبون بنجاح' };
  }

  updateClient(id: string, clientData: Partial<Client>) {
    const index = this.clients.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('الزبون غير موجود');
    }
    this.clients[index] = { 
      ...this.clients[index], 
      ...clientData, 
      updatedAt: new Date().toISOString() 
    };
    return { data: this.clients[index], success: true, message: 'تم تحديث الزبون بنجاح' };
  }

  deleteClient(id: string) {
    const index = this.clients.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('الزبون غير موجود');
    }
    this.clients.splice(index, 1);
    return { success: true, message: 'تم حذف الزبون بنجاح' };
  }

  // Vendors CRUD
  getVendors() {
    return { data: this.vendors, pagination: { total: this.vendors.length, page: 1, limit: 10 } };
  }

  addVendor(vendorData: Omit<Vendor, 'id' | 'createdAt' | 'updatedAt'>) {
    const newVendor: Vendor = {
      ...vendorData,
      id: (this.vendors.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.vendors.push(newVendor);
    return { data: newVendor, success: true, message: 'تم إضافة المورد بنجاح' };
  }

  updateVendor(id: string, vendorData: Partial<Vendor>) {
    const index = this.vendors.findIndex(v => v.id === id);
    if (index === -1) {
      throw new Error('المورد غير موجود');
    }
    this.vendors[index] = { 
      ...this.vendors[index], 
      ...vendorData, 
      updatedAt: new Date().toISOString() 
    };
    return { data: this.vendors[index], success: true, message: 'تم تحديث المورد بنجاح' };
  }

  deleteVendor(id: string) {
    const index = this.vendors.findIndex(v => v.id === id);
    if (index === -1) {
      throw new Error('المورد غير موجود');
    }
    this.vendors.splice(index, 1);
    return { success: true, message: 'تم حذف المورد بنجاح' };
  }
}

export const mockStore = new MockStore();

// Currency formatter for Iraqi Dinar
export const formatIraqiCurrency = (amount: number) => {
  return new Intl.NumberFormat('ar-IQ', {
    style: 'currency',
    currency: 'IQD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Alternative formatter if the above doesn't work
export const formatIraqiCurrencyFallback = (amount: number) => {
  return `${amount.toLocaleString('ar-IQ')} د.ع`;
};