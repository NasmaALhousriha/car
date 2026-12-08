التقنيات المستخدمة
NestJS + TypeScript
Prisma 7 (@prisma/adapter-pg)
PostgreSQL
class-validator & class-transformer

هيكلية المشروع
src/
├── core/database/       # إعداد الاتصال بقاعدة البيانات عبر Prisma
├── shared/              # الأخطاء الموحدة والمحولات والأدوات المشتركة
└── features/cars/       # ميزة إدارة السيارات
    ├── domain/          # تعريف الأنواع وعقود المستودع
    ├── infrastructure/  # تنفيذ استعلامات قاعدة البيانات عبر Prisma
    ├── application/     # منطق العمل وحالات الاستخدام
    ├── presentation/    # استقبال الطلبات (Controller) والتحقق من البيانات (DTO)
    └── cars.module.ts   # ربط طبقات الميزة