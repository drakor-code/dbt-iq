import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, RefreshCw, Eye } from 'lucide-react';
import { formatIQDFallback, getDebtBadgeVariant } from '@/lib/currency';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MainLayout } from '@/components/MainLayout';
import { mockAPI, Vendor } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function Vendors() {
  const { t } = useTranslation();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch vendors data
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setIsLoading(true);
        await mockAPI.delay();
        const data = await mockAPI.getVendors();
        setVendors(data);
      } catch (error) {
        toast.error('فشل في جلب بيانات الموردين');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`هل أنت متأكد من حذف المورد "${name}"؟`)) {
      setVendors(prev => prev.filter(vendor => vendor.id !== id));
      toast.success('تم حذف المورد بنجاح');
    }
  };

  const handleRefresh = async () => {
    try {
      setIsLoading(true);
      await mockAPI.delay();
      const data = await mockAPI.getVendors();
      setVendors(data);
      toast.success('تم تحديث البيانات');
    } catch (error) {
      toast.error('فشل في تحديث البيانات');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 page-transition">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              الموردين
            </h1>
            <p className="text-muted-foreground mt-2">
              إدارة بيانات الموردين ومتابعة الديون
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
            <Button variant="hero" className="gap-2 btn-hover-lift">
              <Plus className="h-4 w-4" />
              زيد مورد
            </Button>
          </div>
        </div>

        {/* Action Bar */}
        <Card className="animate-fade-in-up card-hover">
          <CardHeader>
            <CardTitle className="text-lg">Vendor Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="btn-hover-lift">
                <Plus className="h-4 w-4 mr-2" />
                {t('actions.add')}
              </Button>
              <Button variant="outline" size="sm" className="btn-hover-lift">
                <Edit className="h-4 w-4 mr-2" />
                {t('actions.edit')}
              </Button>
              <Button variant="outline" size="sm" className="btn-hover-lift">
                <Trash2 className="h-4 w-4 mr-2" />
                {t('actions.delete')}
              </Button>
              <Button variant="outline" size="sm" className="btn-hover-lift">
                <RefreshCw className="h-4 w-4 mr-2" />
                {t('actions.refresh')}
              </Button>
              <Button variant="outline" size="sm" className="btn-hover-lift">
                <Eye className="h-4 w-4 mr-2" />
                {t('actions.showAll')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Vendors Table */}
        <Card className="animate-fade-in-up card-hover" style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <CardTitle>Vendor List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('vendor.id')}</TableHead>
                    <TableHead>{t('vendor.name')}</TableHead>
                    <TableHead>{t('vendor.phone')}</TableHead>
                    <TableHead>{t('vendor.address')}</TableHead>
                    <TableHead>{t('vendor.debt')}</TableHead>
                    <TableHead>{t('vendor.createdAt')}</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        جاري تحميل البيانات...
                      </TableCell>
                    </TableRow>
                  ) : vendors.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        ما كو موردين
                      </TableCell>
                    </TableRow>
                  ) : (
                    vendors.map((vendor, index) => (
                      <TableRow 
                        key={vendor.id}
                        className="hover:bg-accent/10 transition-all duration-300 hover:scale-[1.01] animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <TableCell className="font-medium text-right">{vendor.id}</TableCell>
                        <TableCell className="text-right font-medium">{vendor.name}</TableCell>
                        <TableCell className="text-right">{vendor.phone}</TableCell>
                        <TableCell className="text-right">{vendor.email}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={getDebtBadgeVariant(vendor.totalOwed || 0)}>
                            {formatIQDFallback(vendor.totalOwed || 0)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {new Date(vendor.createdAt).toLocaleDateString('ar-IQ')}
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="ghost" size="sm" className="btn-hover-lift">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDelete(vendor.id, vendor.name)}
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
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}