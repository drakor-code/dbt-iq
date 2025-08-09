# إعداد Supabase للمشروع

## 1. إعداد متغيرات البيئة (.env)

قم بتحديث ملف `.env` بمعلومات مشروعك في Supabase:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 2. إعداد جدول المستخدمين في Supabase

قم بتشغيل هذا الـ SQL في Supabase SQL Editor:

```sql
-- إنشاء جدول المستخدمين
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- تفعيل Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- سياسة للقراءة: المستخدمون يمكنهم قراءة ملفهم الشخصي فقط
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

-- سياسة للإدراج: المستخدمون يمكنهم إنشاء ملفهم الشخصي فقط
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- سياسة للتحديث: المستخدمون يمكنهم تحديث ملفهم الشخصي فقط
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- دالة لتحديث updated_at تلقائياً
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- تطبيق الدالة على جدول profiles
CREATE TRIGGER handle_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
```

## 3. إعداد Google OAuth

1. اذهب إلى Supabase Dashboard > Authentication > Providers
2. فعل Google Provider
3. أضف Google Client ID و Client Secret من Google Console
4. أضف Redirect URL: `https://your-project-id.supabase.co/auth/v1/callback`

## 4. إعداد Google Console

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد أو اختر مشروع موجود
3. فعل Google+ API
4. أنشئ OAuth 2.0 credentials
5. أضف Authorized redirect URIs:
   - `https://your-project-id.supabase.co/auth/v1/callback`
   - `http://localhost:5173` (للتطوير المحلي)

## 5. تشغيل المشروع

```bash
npm install
npm run dev
```

## 6. اختبار النظام

- جرب تسجيل الدخول بالإيميل وكلمة السر
- جرب تسجيل الدخول بـ Google
- تأكد من حفظ بيانات المستخدمين في جدول profiles

## ملاحظات مهمة

- تأكد من تفعيل Email confirmation في Supabase إذا كنت تريد تأكيد الإيميل
- يمكنك تخصيص الـ RLS policies حسب احتياجاتك
- بيانات المستخدمين ستحفظ تلقائياً في جدول profiles عند التسجيل