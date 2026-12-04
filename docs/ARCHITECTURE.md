# معماری فرانت‌اند وب‌سایت دبستان غیردولتی پسرانه آفتاب (ارومیه)

این سند معماری، نقشه مسیرها، سیستم طراحی (Design Tokens)، مدل‌های داده نمایشی، کامپوننت‌های مشترک و وضعیت‌های هر صفحه را پیش از کدنویسی تعریف می‌کند.

---

## ۱. نقشه کامل صفحات (Sitemap — ۱۸ مسیر مستقل)

### الف) صفحات عمومی (`(public)` Layout: نوار بالا + هدر مشترک + فوتر مشترک)
| ردیف | مسیر (URL) | عنوان صفحه | هدف اصلی | CTA اصلی |
|---|---|---|---|---|
| ۱ | `/` | صفحه اصلی | معرفی سریع هویت مدرسه، اعتمادسازی و هدایت به مسیرهای کلیدی | «شروع ثبت‌نام» (`/admissions`) و «آشنایی با مدرسه» (`/about`) |
| ۲ | `/about` | درباره مدرسه | روایت، چشم‌انداز، ارزش‌ها، رویکرد تربیتی و معرفی مدیریت (placeholder) | «درخواست بازدید و تماس» (`/contact`) و «ثبت‌نام» (`/admissions`) |
| ۳ | `/admissions` | ثبت‌نام آنلاین | راهنمای شرایط و مدارک، مراحل ثبت‌نام و فرم چندمرحله‌ای پیش‌ثبت‌نام نمایشی | «ثبت نهایی درخواست (نمایشی)» و لینک «پیگیری درخواست» (`/admissions/tracking`) |
| ۴ | `/admissions/tracking` | پیگیری وضعیت ثبت‌نام | استعلام وضعیت درخواست با کد پیگیری و شماره موبایل نمایشی | «جست‌وجوی وضعیت» و «ثبت درخواست جدید» (`/admissions`) |
| ۵ | `/programs` | برنامه‌ها و پایه‌های تحصیلی | معرفی پایه‌های اول تا ششم، مهارت‌های پایه و فوق‌برنامه‌های نمونه | «درخواست مشاوره/بازدید» (`/contact`) و «شروع ثبت‌نام» (`/admissions`) |
| ۶ | `/facilities` | امکانات و فضاهای مدرسه | معرفی تصویری کلاس‌ها، کتابخانه، حیاط ورزشی، آزمایشگاه، نمازخانه و فضاهای خدماتی | «بزرگ‌نمایی تصویر» و «درخواست بازدید حضوری» (`/contact`) |
| ۷ | `/staff` | کادر آموزشی و مدیریتی | معرفی ساختار کادر مدرسه با فیلتر نقش و داده‌های صریحاً placeholder | «تماس با دفتر مدرسه» (`/contact`) |
| ۸ | `/news` | اخبار و اطلاعیه‌ها | فهرست اخبار با جست‌وجو، فیلتر دسته/تاریخ و صفحه‌بندی | «مطالعه خبر» (`/news/[slug]`) |
| ۹ | `/news/[slug]` | جزئیات خبر | مطالعه متن کامل خبر، تصویر شاخص، اشتراک‌گذاری و اخبار مرتبط | «بازگشت به اخبار» (`/news`) |
| ۱۰ | `/calendar` | تقویم آموزشی و رویدادها | تقویم شمسی ماهانه (دسکتاپ) و فهرستی (پیش‌فرض موبایل) با فیلتر دسته و جزئیات | «رفتن به امروز» و «مشاهده جزئیات رویداد» |
| ۱۱ | `/gallery` | گالری تصاویر | نمایش دسته‌بندی‌شده تصاویر مدرسه با Lightbox دسترس‌پذیر صفحه‌کلید | «باز کردن تصویر در نمای بزرگ» |
| ۱۲ | `/contact` | تماس با ما | اطلاعات تماس (placeholder)، فرم ارسال پیام معتبر و راهنمای بازدید | «ارسال پیام (نمایشی)» |
| ۱۳ | `/faq` | پرسش‌های پرتکرار | پاسخ به پرسش‌های ثبت‌نام، آموزش، شهریه و پنل والدین با جست‌وجو و Accordion | «تماس با مدرسه» (`/contact`) و «شروع ثبت‌نام» (`/admissions`) |

### ب) صفحات والدین (`parents` Layouts: جدا از صفحات عمومی)
| ردیف | مسیر (URL) | Layout | هدف اصلی | CTA اصلی |
|---|---|---|---|---|
| ۱۴ | `/parents/login` | `parents/login` (احراز هویت مستقل، بدون فوتر/هدر شلوغ عمومی) | ورود نمایشی با نام کاربری/رمز یا کد یکبارمصرف نمایشی + راهنما | «ورود به پنل والدین (نمایشی)» -> `/parents/dashboard` |
| ۱۵ | `/parents/dashboard` | `parents/(portal)` (Sidebar دسکتاپ + ناوبری موبایل اختصاصی) | نمای کلی پروفایل نمایشی دانش‌آموز، اعلان‌ها، رویدادها، شهریه و میانبرها | «مشاهده شهریه» و «ارسال پیام به معلم» |
| ۱۶ | `/parents/tuition` | `parents/(portal)` | خلاصه مالی نمایشی، جدول/کارت اقساط شمسی، تاریخچه و جریان پرداخت نمایشی | «پرداخت نمایشی (Pending/Success/Failure)» |
| ۱۷ | `/parents/teacher-messages` | `parents/(portal)` | فهرست گفتگوها، نمایش رشته‌پیام‌ها و فرم ارسال پیام نمایشی (Master-Detail در موبایل) | «ارسال پیام به معلم (نمایشی)» |

### ج) صفحه خطای مسیر
| ردیف | مسیر | عنوان | هدف |
|---|---|---|---|
| ۱۸ | `/not-found` (`*`) | صفحه پیدا نشد (۴۰۴) | راهنمایی کاربر به خانه، اخبار، ثبت‌نام و تماس بدون بن‌بست |

---

## ۲. ساختار ناوبری دسکتاپ و موبایل

### ناوبری عمومی
- **نوار بالایی (Utility Bar `#12385B`)**:
  - راست: موقعیت «ارومیه» + ساعات پاسخگویی placeholder («شنبه تا چهارشنبه — ساعات پاسخگویی پس از تایید درج می‌شود»).
  - چپ: شعار «هر روز، یک کشف تازه» + دسترسی سریع «پیگیری ثبت‌نام».
- **هدر اصلی (Sticky Header `#FFFFFF`)**:
  - راست: لوگو (خورشید و کتاب باز) + عنوان «دبستان غیردولتی پسرانه آفتاب».
  - مرکز (دسکتاپ `>= lg`): لینک‌های اصلی: `صفحه اصلی`، `درباره ما` (شامل دسترسی به کادر آموزشی و FAQ در فوتر و مگا/زیرمنوی ساده یا صفحه درباره)، `برنامه‌ها`، `امکانات`، `اخبار`، `تقویم`، `گالری`، `تماس با ما`. (همچنین لینک مستقیم به `/staff` و `/faq` در زیرمنوی «درباره ما» یا نوار ثانویه و فوتر قرار دارد).
  - چپ: دکمه ثانویه «ورود والدین» (`/parents/login`) + دکمه اصلی زرد «ثبت‌نام آنلاین» (`/admissions`).
  - موبایل (`< lg`): دکمه منوی همبرگری با حداقل ابعاد `44×44px` + دکمه فشرده «ثبت‌نام» + Drawer کشویی از راست (RTL) قابل بستن با `Escape` و کلیک پس‌زمینه، شامل تمام لینک‌های عمومی و والدین با وضعیت فعال (`aria-current="page"`).
- **Breadcrumb**: در تمامی صفحات عمومی داخلی (به‌جز `/`) زیر Hero یا بالای محتوا با علامت جداکننده مناسب RTL.
- **فوتر کامل (`#12385B`)**:
  - ستون ۱: لوگو، معرفی کوتاه و نشان placeholder ارومیه.
  - ستون ۲: دسترسی سریع صفحات عمومی (درباره، برنامه‌ها، امکانات، کادر آموزشی، پرسش‌های پرتکرار).
  - ستون ۳: خدمات خانواده‌ها (ثبت‌نام آنلاین، پیگیری ثبت‌نام، تقویم آموزشی، اخبار، ورود والدین).
  - ستون ۴: نشانی، تلفن، ایمیل، ساعات پاسخگویی و شبکه‌های اجتماعی (همگی با برچسب شفاف Placeholder تا زمان تایید مدرسه).

### ناوبری پنل والدین (`parents/(portal)`)
- **Sidebar دسکتاپ**: لوگو و برچسب «پنل والدین (نسخه نمایشی)»، مشخصات دانش‌آموز فرضی، لینک‌های:
  - داشبورد (`/parents/dashboard`)
  - شهریه و پرداخت (`/parents/tuition`)
  - ارتباط با معلم (`/parents/teacher-messages`)
  - تقویم مدرسه (`/calendar`) و بازگشت به سایت عمومی (`/`)
  - خروج نمایشی به `/parents/login`
- **موبایل پنل والدین**: هدر اختصاصی + نوار ناوبری پایین / Drawer اختصاصی پنل والدین بدون تداخل با هدر سایت عمومی.

---

## ۳. سیستم طراحی (Design Tokens)

- **رنگ‌ها**:
  - `--color-navy`: `#12385B` (سرمه‌ای برند — ساختار، تیترها، هدر بالایی، فوتر، متن روی زرد)
  - `--color-navy-dark`: `#0C2640`
  - `--color-blue`: `#2F8FCC` (آبی تعاملی — لینک‌ها، فوکوس، نشان‌ها، حالت فعال)
  - `--color-blue-soft`: `#E9F4FC` (پس‌زمینه ملایم کارت‌های تاکیدی)
  - `--color-yellow`: `#F4B62E` (زرد آفتاب — CTAهای اصلی و تاکید محدود)
  - `--color-yellow-hover`: `#E2A318`
  - `--color-bg`: `#F7FAFE`
  - `--color-surface`: `#FFFFFF`
  - `--color-text`: `#172B3A`
  - `--color-text-muted`: `#5E7182`
  - `--color-border`: `#E3EAF1`
  - رنگ‌های معنایی با کنتراست AA:
    - Success: text `#14532D`, bg `#DCFCE7`, border `#86EFAC`
    - Warning: text `#78350F`, bg `#FEF3C7`, border `#FCD34D`
    - Error: text `#991B1B`, bg `#FEE2E2`, border `#FCA5A5`
    - Info: text `#1E40AF`, bg `#DBEAFE`, border `#93C5FD`
- **تایپوگرافی**: `Vazirmatn` با وزن‌های `400, 500, 600, 700` و fallback سیستم فارسی (`Tahoma, Arial, sans-serif`).
- **فاصله‌ها**: مقیاس ۴/۸ پیکسل (`4, 8, 12, 16, 24, 32, 48, 64, 80`).
- **شعاع گوشه (Radius)**:
  - `--radius-sm`: `8px`
  - `--radius-md`: `12px`
  - `--radius-lg`: `16px`
  - `--radius-xl`: `24px`
  - `--radius-pill`: `9999px`
- **سایه (Shadows)**: نرم و کنترل‌شده (`0 2px 10px rgba(18, 56, 91, 0.05)` و `0 10px 28px rgba(18, 56, 91, 0.08)`).
- **Breakpointها**: `360px` (Mobile-first base)، `sm: 640px`، `md: 768px`، `lg: 1024px`، `xl: 1280px`، `2xl: 1440px`.

---

## ۴. مدل محتوایی فرانت‌اند (Mock Data Types)

- `NewsArticle`: `{ slug, title, summary, content[], category, jalaliDate, isoDate, image, imageAlt, imageCaption, isDemo }`
- `SchoolEvent`: `{ id, title, jalaliDate, jalaliYear, jalaliMonth, jalaliDay, timeRange, category, location, description, isDemo }`
- `GradeProgram`: `{ id, gradeTitle, ageRangePlaceholder, overview, goals[], sampleActivities[], isPlaceholder }`
- `FacilityItem`: `{ id, title, category, description, parentTip, image, imageAlt, statusNote }`
- `StaffMember`: `{ id, displayTitle, roleCategory, roleLabel, summary, avatarMode, isPlaceholder }`
- `GalleryItem`: `{ id, title, category, caption, alt, image, width, height, consentNote }`
- `FaqItem`: `{ id, category, question, answer, relatedRoute, relatedLabel, isPlaceholder }`
- `AdmissionTrackingRecord`: `{ code, parentPhoneLast4, studentAlias, grade, status, statusLabel, updatedJalali, note, checklist[] }`
- `TuitionInstallment`: `{ id, title, dueDateJalali, amountLabelDemo, status, receiptCodeDemo }`
- `TeacherThread`: `{ id, teacherRoleTitle, subject, gradeLabel, lastUpdatedJalali, unreadCount, messages[] }`

---

## ۵. کامپوننت‌های مشترک و اختصاصی

- **کامپوننت‌های مشترک (`src/components/ui`)**:
  - `Button` (variants: `primary`, `secondary`, `navy`, `ghost`, `danger`؛ حداقل ارتفاع `44px`)
  - `Card`، `StatusBadge`، `Alert`، `Toast`
  - `FormField` (`Input`، `Select`، `Textarea`، `Checkbox`، `RadioGroup` با `label` واقعی و پیام خطای متصل به `aria-describedby`)
  - `Breadcrumb`، `Pagination`، `Tabs`، `Accordion`
  - `Modal` / `Drawer` (مدیریت فوکوس و بستن با `Escape`)
  - `EmptyState`، `Skeleton`
- **کامپوننت‌های چیدمان (`src/components/layout`)**:
  - `SiteTopBar`، `SiteHeader`، `MobileDrawer`، `SiteFooter`، `AaftabLogo`
  - `ParentPortalShell` (Sidebar + Header + Mobile Nav + Demo Banner)
- **کامپوننت‌های اختصاصی صفحات**:
  - خانه: `HomeHero`، `QuickShortcuts`، `MiniJalaliCalendar`، `QuickTrackingWidget`
  - ثبت‌نام: `AdmissionsStepperForm`
  - پیگیری: `TrackingLookupPanel`
  - اخبار: `NewsExplorer`
  - تقویم: `JalaliCalendarView` (نمای ماهانه + فهرستی + جزئیات)
  - گالری: `GalleryLightboxGrid`
  - تماس: `ContactFormPanel`
  - والدین: `ParentLoginPanel`، `TuitionPaymentSimulator`، `TeacherMessagingApp`

---

## ۶. وضعیت‌های استاندارد در تمام صفحات

تمام صفحات تعاملی پنج وضعیت زیر را پوشش می‌دهند:
1. **Normal**: نمایش داده‌های ساختاریافته با برچسب شفاف `نمونه نمایشی / Placeholder` در موارد بدون تایید مدرسه.
2. **Loading**: حالت انتظار دکمه‌ها (`disabled` + `aria-busy`) یا `Skeleton` در بارگذاری/جست‌وجوی شبیه‌سازی‌شده.
3. **Empty**: پیام روشن و دکمه بازنشانی فیلترها هنگام نبود نتیجه (در اخبار، تقویم، گالری، FAQ، پیگیری و پیام‌ها).
4. **Error**: پیام خطای قابل فهم در سطح فیلد و خلاصه فرم، و صفحه اختصاصی ۴۰۴ و خبر ناموجود.
5. **Success**: بازخورد مشخص و در دسترس برای ارسال موفق فرم ثبت‌نام، تماس، پرداخت نمایشی و پیام معلم.
