import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      vendors: 'Vendors',
      clients: 'Clients',
      reports: 'Reports',
      users: 'Users',
      settings: 'Settings',
      support: 'Support',
      adminChat: 'Admin Chat',
      howToUse: 'How to use the program',
      
      // Auth
      auth: {
        title: 'Debt-IQ',
        email: 'Email',
        username: 'Username',
        password: 'Password',
        firstName: 'First Name',
        lastName: 'Last Name',
        confirmPassword: 'Confirm Password',
        loginButton: 'Log In',
        signUpButton: 'Sign Up',
        signUp: 'Sign Up',
        logIn: 'Log In',
        logout: 'Log Out',
        switchAccount: 'Switch Account',
        close: 'Close',
        alreadyHaveAccount: 'Already have an account? Log in',
        dontHaveAccount: "Don't have an account? Sign up"
      },
      // Keep login for backward compatibility
      login: {
        title: 'Debt-IQ',
        email: 'Email',
        username: 'Username',
        password: 'Password',
        loginButton: 'Log In',
        close: 'Close'
      },
      
      // Dashboard
      dashboard: {
        title: 'Dashboard',
        clientsDebt: "Clients' Debt",
        vendorsDebt: "Vendors' Debt"
      },
      
      // Common actions
      actions: {
        add: 'Add',
        edit: 'Edit',
        delete: 'Delete',
        refresh: 'Refresh',
        showAll: 'Show All',
        save: 'Save',
        cancel: 'Cancel',
        export: 'Export'
      },
      
      // Vendors
      vendor: {
        title: 'Vendors',
        id: 'Vendor ID',
        name: 'Name',
        phone: 'Phone',
        address: 'Address',
        debt: 'Debt',
        createdAt: 'Created At',
        addVendor: 'Add Vendor',
        editVendor: 'Edit Vendor'
      },
      
      // Clients
      client: {
        title: 'Clients',
        name: 'Name',
        phone: 'Phone',
        address: 'Address',
        debt: 'Debt',
        addClient: 'Add Client',
        editClient: 'Edit Client'
      }
    }
  },
  ar: {
    translation: {
      // Navigation - Iraqi Arabic
      navigation: 'التنقل',
      home: 'الصفحة الرئيسية',
      vendors: 'الموردين',
      clients: 'الزبائن',
      reports: 'التقارير',
      users: 'المستخدمين',
      settings: 'الإعدادات',
      support: 'المساعدة',
      adminChat: 'محادثة الإدارة',
      howToUse: 'شلون استخدم البرنامج',
      
      // Auth - Iraqi Arabic
      auth: {
        title: 'Debt-IQ',
        email: 'الإيميل',
        username: 'اسم المستخدم',
        password: 'كلمة السر',
        firstName: 'الاسم الأول',
        lastName: 'الاسم الأخير',
        confirmPassword: 'تأكيد كلمة السر',
        loginButton: 'ادخل',
        signUpButton: 'سجل',
        signUp: 'تسجيل',
        logIn: 'دخول',
        logout: 'خروج',
        switchAccount: 'تبديل الحساب',
        close: 'سكر',
        alreadyHaveAccount: 'عندك حساب؟ ادخل هنا',
        dontHaveAccount: 'ما عندك حساب؟ سجل هنا'
      },
      // Keep login for backward compatibility
      login: {
        title: 'Debt-IQ',
        email: 'الإيميل',
        username: 'اسم المستخدم',
        password: 'كلمة السر',
        loginButton: 'ادخل',
        close: 'سكر'
      },
      
      // Dashboard - Iraqi Arabic
      dashboard: {
        title: 'لوحة التحكم',
        overview: 'نظرة عامة على نظام إدارة الديون',
        clientsDebt: 'ديون الزبائن',
        vendorsDebt: 'ديون الموردين'
      },
      
      // Common actions - Iraqi Arabic
      actions: {
        add: 'زيد',
        edit: 'عدل',
        delete: 'احذف',
        refresh: 'حدث',
        showAll: 'اعرض الكل',
        save: 'احفظ',
        cancel: 'الغي',
        export: 'صدر'
      },
      
      // Vendors - Iraqi Arabic
      vendor: {
        title: 'الموردين',
        id: 'رقم المورد',
        name: 'الاسم',
        phone: 'رقم الهاتف',
        address: 'العنوان',
        debt: 'الدين',
        createdAt: 'تاريخ الإنشاء',
        addVendor: 'زيد مورد',
        editVendor: 'عدل المورد'
      },
      
      // Clients - Iraqi Arabic
      client: {
        title: 'الزبائن',
        name: 'الاسم',
        phone: 'رقم الهاتف',
        address: 'العنوان',
        debt: 'الدين',
        addClient: 'زيد زبون',
        editClient: 'عدل الزبون'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already does escaping
    }
  });

export default i18n;