import { useTranslation } from 'react-i18next';
import { MainLayout } from '@/components/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Phone, 
  Mail, 
  Globe, 
  MessageCircle, 
  Building2, 
  HelpCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';

const Support = () => {
  const { t } = useTranslation();

  const contactMethods = [
    {
      icon: Phone,
      title: 'الهاتف',
      value: '+966 50 123 4567',
      description: 'للدعم الفوري والاستفسارات العاجلة',
      action: 'اتصل الآن',
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      value: 'support@afnan-it.com',
      description: 'للاستفسارات التفصيلية والدعم التقني',
      action: 'إرسال رسالة',
    },
    {
      icon: MessageCircle,
      title: 'الدردشة المباشرة',
      value: 'متوفر 24/7',
      description: 'للحصول على مساعدة فورية عبر الدردشة',
      action: 'بدء الدردشة',
    },
  ];

  const helpResources = [
    {
      icon: BookOpen,
      title: 'دليل المستخدم',
      description: 'دليل شامل لاستخدام جميع ميزات النظام',
    },
    {
      icon: HelpCircle,
      title: 'الأسئلة الشائعة',
      description: 'إجابات على الأسئلة الأكثر شيوعاً',
    },
    {
      icon: Globe,
      title: 'البرامج التدريبية',
      description: 'فيديوهات تدريبية لتعلم استخدام النظام',
    },
  ];

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t('support')}</h1>
            <p className="text-muted-foreground mt-1">
              الحصول على المساعدة والدعم التقني
            </p>
          </div>
        </div>

        {/* Company Info */}
        <Card className="shadow-card bg-gradient-card border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Building2 className="h-6 w-6" />
              شركة أفنان لحلول تقنية المعلومات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">عن الشركة</h3>
                <p className="text-muted-foreground leading-relaxed">
                  شركة رائدة في مجال تطوير الحلول التقنية المتخصصة في أنظمة إدارة الأعمال 
                  والمالية. نقدم حلول مبتكرة تساعد الشركات على تحسين كفاءة العمل وإدارة مواردها بفعالية.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">الخدمات</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• تطوير أنظمة إدارة الأعمال</li>
                  <li>• حلول إدارة المخزون والمبيعات</li>
                  <li>• أنظمة إدارة الموارد البشرية</li>
                  <li>• الدعم التقني والصيانة</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-smooth">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                  <method.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{method.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <p className="font-semibold text-primary">{method.value}</p>
                <p className="text-sm text-muted-foreground">{method.description}</p>
                <Button variant="outline" className="w-full">
                  {method.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Help Resources */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>مصادر المساعدة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {helpResources.map((resource, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-accent/20 transition-smooth cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <resource.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{resource.title}</h4>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Website Link */}
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">الموقع الإلكتروني</h3>
                  <p className="text-muted-foreground">زيارة موقعنا للمزيد من المعلومات</p>
                </div>
              </div>
              <Button variant="premium">
                <ExternalLink className="h-4 w-4 mr-2" />
                زيارة الموقع
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Support;