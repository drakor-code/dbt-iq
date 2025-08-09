import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MainLayout } from '@/components/MainLayout';
import { mockAPI, Client } from '@/lib/mock-data';
import { formatIQDFallback, getDebtBadgeVariant } from '@/lib/currency';
import { toast } from 'sonner';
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
import { Plus, Edit, Trash2, RefreshCw, Eye } from 'lucide-react';

const Clients = () => {
  const { t } = useTranslation();
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch clients data
  useEffect(() => {
    const fetchClients = async () => {
      try {
        setIsLoading(true);
        await mockAPI.delay();
        const data = await mockAPI.getClients();
        setClients(data);
      } catch (error) {
        toast.error('فشل في جلب بيانات الزبائن');
      } finally {
        setIsLoading(false);
      }
    };

    fetchClients();
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`هل أنت متأكد من حذف الزبون "${name}"؟`)) {
      setClients(prev => prev.filter(client => client.id !== id));
      toast.success('تم حذف الزبون بنجاح');
    }
  };

  const handleRefresh = async () => {
    try {
      setIsLoading(true);
      await mockAPI.delay();
      const data = await mockAPI.getClients();
      setClients(data);
      toast.success('تم تحديث البيانات');
    } catch (error) {
      toast.error('فشل في تحديث البيانات');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="p-6 space-y-6 page-transition">
        {/* Header Section */}
        <div className="flex items-center justify-between animate-fade-in-down">
          <div>
            <h1 className="text-3xl font-bold text-foreground">الزبائن</h1>
            <p className="text-muted-foreground mt-1">
              إدارة بيانات الزبائن ومتابعة الديون
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRefresh} className="btn-hover-lift">
              <RefreshCw className="h-4 w-4 mr-2" />
              حدث
            </Button>
            <Button variant="outline" size="sm" className="btn-hover-lift">
              <Eye className="h-4 w-4 mr-2" />
              عرض الكل
            </Button>
            <Button variant="premium" size="sm" className="btn-hover-lift">
              <Plus className="h-4 w-4 mr-2" />
              زيد زبون
            </Button>
          </div>
        </div>

        {/* Clients Table */}
        <Card className="shadow-card animate-fade-in-up card-hover">
          <CardHeader>
            <CardTitle className="text-xl">قائمة الزبائن</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-accent/20">
                  <TableHead className="text-right font-semibold">رقم الزبون</TableHead>
                  <TableHead className="text-right font-semibold">الاسم</TableHead>
                  <TableHead className="text-right font-semibold">الهاتف</TableHead>
                  <TableHead className="text-right font-semibold">الإيميل</TableHead>
                  <TableHead className="text-right font-semibold">المديونية</TableHead>
                  <TableHead className="text-right font-semibold">تاريخ الإنشاء</TableHead>
                  <TableHead className="text-center font-semibold">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      جاري تحميل البيانات...
                    </TableCell>
                  </TableRow>
                ) : clients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      ما كو زبائن
                    </TableCell>
                  </TableRow>
                ) : (
                  clients.map((client, index) => (
                    <TableRow 
                      key={client.id} 
                      className="hover:bg-accent/10 transition-all duration-300 hover:scale-[1.01] animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <TableCell className="font-medium text-right">{client.id}</TableCell>
                      <TableCell className="text-right font-medium">{client.name}</TableCell>
                      <TableCell className="text-right">{client.phone}</TableCell>
                      <TableCell className="text-right">{client.email}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={getDebtBadgeVariant(client.totalDebt || 0)}>
                          {formatIQDFallback(client.totalDebt || 0)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {new Date(client.createdAt).toLocaleDateString('ar-IQ')}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button variant="ghost" size="sm" className="btn-hover-lift">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDelete(client.id, client.name)}
                            disabled={isLoading}
                            className="btn-hover-lift"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Clients;