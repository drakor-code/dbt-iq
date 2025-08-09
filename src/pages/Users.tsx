import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainLayout } from '@/components/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, RefreshCw, Eye, Shield, User } from 'lucide-react';

// Mock data for users
const mockUsers = [
  {
    id: 1,
    fullName: 'أحمد محمد الإدارة',
    username: 'admin',
    role: 'Admin',
    createdAt: '2024-01-01',
    lastLogin: '2024-08-03',
  },
  {
    id: 2,
    fullName: 'سارة أحمد',
    username: 'sara.ahmed',
    role: 'Staff',
    createdAt: '2024-02-15',
    lastLogin: '2024-08-02',
  },
  {
    id: 3,
    fullName: 'محمد علي',
    username: 'mohammed.ali',
    role: 'Staff',
    createdAt: '2024-03-10',
    lastLogin: '2024-07-30',
  },
];

const Users = () => {
  const { t } = useTranslation();
  const [users] = useState(mockUsers);

  const getRoleIcon = (role: string) => {
    return role === 'Admin' ? Shield : User;
  };

  const getRoleBadgeVariant = (role: string) => {
    return role === 'Admin' ? 'default' : 'secondary';
  };

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t('users')}</h1>
            <p className="text-muted-foreground mt-1">
              إدارة المستخدمين والصلاحيات
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t('refresh')}
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              عرض الكل
            </Button>
            <Button variant="premium" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              إضافة مستخدم
            </Button>
          </div>
        </div>

        {/* Users Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-xl">قائمة المستخدمين</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-accent/20">
                  <TableHead className="text-right font-semibold">الاسم الكامل</TableHead>
                  <TableHead className="text-right font-semibold">اسم المستخدم</TableHead>
                  <TableHead className="text-right font-semibold">الدور</TableHead>
                  <TableHead className="text-right font-semibold">تاريخ الإنشاء</TableHead>
                  <TableHead className="text-right font-semibold">آخر دخول</TableHead>
                  <TableHead className="text-center font-semibold">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => {
                  const RoleIcon = getRoleIcon(user.role);
                  return (
                    <TableRow key={user.id} className="hover:bg-accent/10 transition-smooth">
                      <TableCell className="text-right font-medium">{user.fullName}</TableCell>
                      <TableCell className="text-right">{user.username}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                          <Badge variant={getRoleBadgeVariant(user.role)} className="gap-1">
                            <RoleIcon className="h-3 w-3" />
                            {user.role === 'Admin' ? 'مدير' : 'موظف'}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {user.createdAt}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {user.lastLogin}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" disabled={user.role === 'Admin'}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">1</h3>
                  <p className="text-sm text-muted-foreground">المديرين</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <User className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">2</h3>
                  <p className="text-sm text-muted-foreground">الموظفين</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Users;