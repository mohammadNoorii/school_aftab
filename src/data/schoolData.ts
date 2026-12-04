export type NewsCategory = "اطلاعیه‌ها" | "رویدادها" | "اخبار آموزشی" | "فعالیت‌ها";

export interface NewsArticle {
  slug: string;
  title: string;
  summary: string;
  content: { heading?: string; paragraphs: string[] }[];
  category: NewsCategory;
  jalaliDate: string;
  jalaliYearMonth: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  isDemo: boolean;
}

export type EventCategory = "آموزشی" | "فرهنگی و تربیتی" | "ثبت‌نام و اداری" | "ورزشی و اردو";

export interface SchoolEvent {
  id: string;
  title: string;
  jalaliYear: number;
  jalaliMonth: number;
  jalaliDay: number;
  jalaliDateLabel: string;
  timeRange: string;
  category: EventCategory;
  location: string;
  description: string;
  isDemo: boolean;
}

export interface GradeProgram {
  id: string;
  gradeTitle: string;
  cycleLabel: string;
  ageRangeNote: string;
  overview: string;
  goals: string[];
  sampleActivities: string[];
  isPlaceholder: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  parentTip: string;
  image: string;
  imageAlt: string;
  statusNote: string;
}

export type StaffRoleCategory = "مدیریت و معاونت" | "آموزگاران" | "مشاوره و امور تربیتی" | "کادر اجرایی";

export interface StaffMember {
  id: string;
  displayTitle: string;
  roleLabel: string;
  roleCategory: StaffRoleCategory;
  summary: string;
  isPlaceholder: boolean;
}

export type GalleryCategory = "فضای مدرسه" | "کلاس‌ها" | "فعالیت‌ها" | "مناسبت‌ها و رویدادها";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  alt: string;
  image: string;
  width: number;
  height: number;
  consentNote: string;
}

export type FaqCategory = "ثبت‌نام" | "برنامه آموزشی" | "ارتباط با مدرسه" | "شهریه" | "خدمات والدین";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedRoute: string;
  relatedLabel: string;
  isPlaceholder: boolean;
}

export type TrackingStatus =
  | "pending_review"
  | "needs_documents"
  | "initial_approved"
  | "completed";

export interface AdmissionTrackingRecord {
  code: string;
  parentPhoneLast4: string;
  studentAlias: string;
  grade: string;
  status: TrackingStatus;
  statusLabel: string;
  updatedJalali: string;
  note: string;
  checklist: { label: string; done: boolean }[];
}

export interface TuitionInstallment {
  id: string;
  title: string;
  dueDateJalali: string;
  amountDemo: string;
  status: "paid" | "pending" | "overdue_demo";
  statusLabel: string;
  receiptCodeDemo?: string;
}

export interface TeacherMessage {
  id: string;
  sender: "parent" | "teacher";
  senderTitle: string;
  body: string;
  sentAtJalali: string;
  read: boolean;
}

export interface TeacherThread {
  id: string;
  teacherRoleTitle: string;
  subject: string;
  gradeLabel: string;
  lastUpdatedJalali: string;
  unreadCount: number;
  messages: TeacherMessage[];
}

export const SCHOOL_INFO = {
  name: "دبستان غیردولتی پسرانه آفتاب",
  shortName: "دبستان آفتاب",
  city: "ارومیه",
  tagline: "هر روز، یک کشف تازه",
  description:
    "وب‌سایت رسمی نمونه برای معرفی فضاهای آموزشی، برنامه‌ها، اخبار و خدمات خانواده دبستان غیردولتی پسرانه آفتاب در ارومیه.",
  // تمام موارد تماس زیر تا تایید اطلاعات واقعی مدرسه به‌عنوان Placeholder مشخص شده‌اند
  addressPlaceholder: "[نشانی دقیق دبستان در ارومیه پس از تایید مدرسه درج می‌شود]",
  phonePlaceholder: "۰۴۴-۰۰۰۰۰۰۰۰ (شماره نمونه / نیازمند درج شماره رسمی)",
  emailPlaceholder: "info@aaftab-school-example.ir (نمونه)",
  officeHoursPlaceholder: "شنبه تا چهارشنبه، ساعات پاسخگویی پس از تایید درج می‌شود",
  socialPlaceholders: [
    { label: "کانال اطلاع‌رسانی (نمونه)", href: "/contact#official-channels" },
    { label: "صفحه رسمی مدرسه (نمونه)", href: "/contact#official-channels" },
  ],
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "aghaz-pish-sabtenam-tahsil-jadid",
    title: "اطلاعیه نمونه: آغاز پیش‌ثبت‌نام سال تحصیلی جدید",
    summary:
      "راهنمای گام‌به‌گام آشنایی خانواده‌های گرامی ارومیه با مراحل پیش‌ثبت‌نام، مدارک اولیه و زمان‌بندی مصاحبه آشنایی.",
    category: "اطلاعیه‌ها",
    jalaliDate: "۲۵ آذر ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۹",
    image: "/images/news-registration.webp",
    imageAlt: "دفترچه و مداد آماده‌شده روی میز مطالعه برای ثبت‌نام سال تحصیلی",
    imageCaption: "عکس نمونه مرتبط با ثبت‌نام و آغاز سال تحصیلی",
    isDemo: true,
    content: [
      {
        heading: "روند پیش‌ثبت‌نام نمایشی",
        paragraphs: [
          "این خبر یک محتوای نمونه برای نمایش ساختار صفحه جزئیات خبر در وب‌سایت دبستان غیردولتی پسرانه آفتاب است. تاریخ‌های قطعی ثبت‌نام، ظرفیت پایه‌ها و شرایط دقیق پس از اعلام رسمی مدیریت مدرسه در همین بخش منتشر می‌شود.",
          "خانواده‌های علاقه‌مند می‌توانند از طریق صفحه «ثبت‌نام آنلاین» اطلاعات اولیه خود را در قالب پیش‌نویس نمایشی ثبت کنند یا برای هماهنگی بازدید حضوری از فضای مدرسه با دفتر تماس بگیرند.",
        ],
      },
      {
        heading: "مسیر پیگیری درخواست",
        paragraphs: [
          "پس از تکمیل فرم ثبت‌نام در سایت، یک کد پیگیری نمایشی در اختیار شما قرار می‌گیرد تا مراحل بررسی مدارک و وضعیت درخواست را به‌صورت آزمایشی در صفحه «پیگیری ثبت‌نام» مشاهده کنید.",
        ],
      },
    ],
  },
  {
    slug: "jashn-hafte-danesh-amooz-va-neshat",
    title: "گزارش نمونه: برگزاری جشنواره نشاط و کتاب‌خوانی در حیاط مدرسه",
    summary:
      "نگاهی به برنامه‌های شاد تربیتی، ایستگاه‌های مطالعه و فعالیت‌های گروهی دانش‌آموزان در فضایی امن و صمیمی.",
    category: "رویدادها",
    jalaliDate: "۱۸ آذر ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۹",
    image: "/images/news-celebration.webp",
    imageAlt: "مدادهای رنگی شاد روی پس‌زمینه زرد ویژه برنامه‌های نشاط و خلاقیت",
    imageCaption: "عکس نمونه برای رویدادهای فرهنگی و فعالیت‌های خلاقیت",
    isDemo: true,
    content: [
      {
        heading: "تلفیق یادگیری و شادی در دبستان",
        paragraphs: [
          "در دبستان پسرانه آفتاب باور داریم نشاط و امنیت روانی پایه یادگیری عمیق است. رویدادهای فرهنگی و مناسبتی مدرسه با هدف تقویت مهارت‌های اجتماعی، مسئولیت‌پذیری و کار تیمی دانش‌آموزان طراحی می‌شوند.",
          "متن این گزارش به‌صورت نمونه درج شده است و پس از راه‌اندازی بخش مدیریت محتوا، گزارش‌ها و عکس‌های دارای مجوز والدین جایگزین خواهد شد.",
        ],
      },
    ],
  },
  {
    slug: "kargah-azmayeshgah-olom-va-khalaghiat",
    title: "خبر آموزشی نمونه: برنامه‌های دست‌ورزی و کارگاه علوم پایه",
    summary:
      "معرفی شیوه اجرای فعالیت‌های آزمایشگاهی ساده و مشاهده علمی برای تقویت کنجکاوی پسران دوره ابتدایی.",
    category: "اخبار آموزشی",
    jalaliDate: "۱۰ آذر ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۹",
    image: "/images/facility-science-lab.webp",
    imageAlt: "میکروسکوپ و تجهیزات آزمایشگاهی علوم در محیط کارگاه",
    imageCaption: "عکس نمونه از فضای کارگاه علوم",
    isDemo: true,
    content: [
      {
        heading: "یادگیری با تجربه و پرسشگری",
        paragraphs: [
          "ساعت‌های آزمایشگاه و کارگاه علوم در برنامه‌های نمونه مدرسه به‌گونه‌ای طراحی می‌شوند که دانش‌آموزان مفاهیم کتاب درسی را با مشاهده مستقیم و ابزارهای ایمن تجربه کنند.",
          "جزئیات دقیق برنامه هفتگی هر پایه و ساعات آزمایشگاه پس از تایید شورای آموزشی مدرسه در صفحه «برنامه‌ها و پایه‌ها» به‌روزرسانی می‌شود.",
        ],
      },
    ],
  },
  {
    slug: "neshast-ashnayi-khanevadeh-va-madreseh",
    title: "فراخوان نمونه: نشست هم‌اندیشی خانه و مدرسه",
    summary:
      "دعوت از اولیای گرامی برای بررسی برنامه‌های پرورشی نیم‌سال و تقویت تعامل سازنده بین والدین و آموزگاران.",
    category: "فعالیت‌ها",
    jalaliDate: "۰۳ آذر ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۹",
    image: "/images/facility-classroom.webp",
    imageAlt: "کتاب‌های درسی و گچ پای تخته کلاس درس",
    imageCaption: "عکس نمونه فضای آموزشی و کلاس درس",
    isDemo: true,
    content: [
      {
        heading: "همراهی والدین در مسیر رشد کودک",
        paragraphs: [
          "ارتباط مستمر و محترمانه میان خانواده و مدرسه یکی از ستون‌های اصلی دبستان آفتاب است. نشست‌های فصلی با هدف هم‌افزایی تربیتی و شنیدن دیدگاه‌های والدین برگزار می‌شود.",
          "والدین گرامی می‌توانند پس از تایید رسمی تقویم، زمان‌بندی نشست‌ها را از بخش «تقویم آموزشی» دنبال کنند.",
        ],
      },
    ],
  },
  {
    slug: "bahrebardari-ketabkhaneh-kelasi",
    title: "فعالیت کتاب‌خوانی نمونه: طرح زنگ مطالعه و قصه‌گویی",
    summary:
      "آشنایی با قفسه‌های کتاب متناسب با سن دانش‌آموزان اول تا ششم و ترویج عادت مطالعه روزانه.",
    category: "فعالیت‌ها",
    jalaliDate: "۲۴ آبان ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۸",
    image: "/images/facility-library.webp",
    imageAlt: "کتابخانه روشن مدرسه با قفسه‌های کتاب و میزهای مطالعه",
    imageCaption: "عکس نمونه کتابخانه و سالن مطالعه",
    isDemo: true,
    content: [
      {
        heading: "دوستی با کتاب از سال‌های نخست",
        paragraphs: [
          "کتابخانه مدرسه فضایی آرام و دوست‌داشتنی برای آشنایی دانش‌آموزان با داستان‌های مناسب سن، کتاب‌های علمی مصور و تقویت روان‌خوانی است.",
        ],
      },
    ],
  },
  {
    slug: "varzesh-sobghahi-va-bazi-hayat",
    title: "اطلاعیه ورزشی نمونه: برنامه‌های تندرستی و بازی‌های گروهی",
    summary:
      "اهمیت تحرک بدنی سالم، بازی‌های هدفمند در حیاط ایمن و آموزش روحیه ورزشی برای دانش‌آموزان.",
    category: "رویدادها",
    jalaliDate: "۱۲ آبان ۱۴۰۵",
    jalaliYearMonth: "۱۴۰۵/۰۸",
    image: "/images/facility-sports-yard.webp",
    imageAlt: "زمین چمن و دروازه فوتبال ورزشی مدرسه در روز آفتابی",
    imageCaption: "عکس نمونه فضای ورزشی روباز",
    isDemo: true,
    content: [
      {
        heading: "سلامت جسم کنار رشد ذهنی",
        paragraphs: [
          "در حیاط ورزشی مدرسه، زنگ‌های ورزش و تفریح تحت نظارت مربیان با تجهیزات مناسب سن کودکان برگزار می‌شود.",
        ],
      },
    ],
  },
];

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: "ev-1",
    title: "آغاز بازه پیش‌ثبت‌نام و بازدید حضوری (نمونه)",
    jalaliYear: 1405,
    jalaliMonth: 9,
    jalaliDay: 15,
    jalaliDateLabel: "۱۵ آذر ۱۴۰۵",
    timeRange: "۰۹:۰۰ تا ۱۲:۳۰ (نمونه)",
    category: "ثبت‌نام و اداری",
    location: "دفتر پذیرش دبستان آفتاب (ارومیه)",
    description: "رویداد نمونه برای نمایش برنامه بازدید خانواده‌ها و تحویل مدارک اولیه.",
    isDemo: true,
  },
  {
    id: "ev-2",
    title: "نشست صمیمی اولیا و آموزگاران (نمونه)",
    jalaliYear: 1405,
    jalaliMonth: 9,
    jalaliDay: 20,
    jalaliDateLabel: "۲۰ آذر ۱۴۰۵",
    timeRange: "۱۰:۰۰ تا ۱۱:۳۰ (نمونه)",
    category: "آموزشی",
    location: "سالن اجتماعات / کلاس‌های پایه‌ها",
    description: "بررسی روند پیشرفت نیم‌سال اول و پاسخ‌گویی به پرسش‌های والدین به‌صورت نمونه.",
    isDemo: true,
  },
  {
    id: "ev-3",
    title: "جشنواره قصه‌گویی و کتاب‌خوانی (نمونه)",
    jalaliYear: 1405,
    jalaliMonth: 9,
    jalaliDay: 25,
    jalaliDateLabel: "۲۵ آذر ۱۴۰۵",
    timeRange: "۰۸:۳۰ تا ۱۰:۳۰ (نمونه)",
    category: "فرهنگی و تربیتی",
    location: "کتابخانه و حیاط مدرسه",
    description: "برنامه فرهنگی نمونه برای تقویت بیان، اعتمادبه‌نفس و اشتیاق به مطالعه.",
    isDemo: true,
  },
  {
    id: "ev-4",
    title: "مسابقات دوستانه مهارت‌های ورزشی (نمونه)",
    jalaliYear: 1405,
    jalaliMonth: 10,
    jalaliDay: 4,
    jalaliDateLabel: "۴ دی ۱۴۰۵",
    timeRange: "۰۹:۳۰ تا ۱۱:۴۵ (نمونه)",
    category: "ورزشی و اردو",
    location: "زمین ورزشی حیاط مدرسه",
    description: "فعالیت ورزشی گروهی نمونه با تمرکز بر همکاری تیمی و نشاط دانش‌آموزان.",
    isDemo: true,
  },
  {
    id: "ev-5",
    title: "ارزشیابی توصیفی میان‌دوره (نمونه)",
    jalaliYear: 1405,
    jalaliMonth: 10,
    jalaliDay: 14,
    jalaliDateLabel: "۱۴ دی ۱۴۰۵",
    timeRange: "طول ساعات مدرسه (نمونه)",
    category: "آموزشی",
    location: "کلاس‌های درس پایه‌ها",
    description: "زمان‌بندی نمونه برای مرور آموخته‌های دانش‌آموزان؛ برنامه رسمی پس از تایید درج می‌شود.",
    isDemo: true,
  },
];

export const GRADE_PROGRAMS: GradeProgram[] = [
  {
    id: "grade-1",
    gradeTitle: "پایه اول ابتدایی",
    cycleLabel: "دوره اول ابتدایی",
    ageRangeNote: "نیازمند تطبیق با تاریخ تولد مصوب آموزش و پرورش",
    overview:
      "شروعی آرام، دلگرم‌کننده و شاد برای آشنایی با فضای مدرسه، الفبای فارسی، مفاهیم پایه عدد و نظم فردی.",
    goals: [
      "تقویت سواد خواندن و نوشتن با بازی‌های آوایی و داستان",
      "آشنایی ملموس با مفاهیم شمارش و الگوهای ریاضی",
      "ایجاد حس امنیت، دوستی و اشتیاق روزانه به مدرسه",
    ],
    sampleActivities: ["زنگ قصه‌گویی مصور", "بازی‌های دست‌ورزی ریاضی", "آشنایی با مهارت‌های فردی (نمونه)"],
    isPlaceholder: true,
  },
  {
    id: "grade-2",
    gradeTitle: "پایه دوم ابتدایی",
    cycleLabel: "دوره اول ابتدایی",
    ageRangeNote: "تکمیل مهارت‌های خواندن و نوشتن پایه",
    overview:
      "تثبیت روان‌خوانی، گسترش دایره واژگان، حل مسئله‌های ساده زندگی روزمره و تقویت کنجکاوی علمی.",
    goals: [
      "روان‌خوانی متن‌های متناسب و نوشتن جملات منظم",
      "درک مفاهیم جمع، تفریق و اندازه‌گیری کاربردی",
      "تمرین همکاری در گروه‌های کوچک کلاسی",
    ],
    sampleActivities: ["نمایش‌های کلاسی ادبی", "مشاهده گیاهان در آزمایشگاه ساده", "مسابقه الگوهای فکری (نمونه)"],
    isPlaceholder: true,
  },
  {
    id: "grade-3",
    gradeTitle: "پایه سوم ابتدایی",
    cycleLabel: "دوره اول ابتدایی",
    ageRangeNote: "گذار به مهارت‌های تحلیلی پایه",
    overview:
      "پرورش دقت در درک مطلب، تقویت مفاهیم ضرب و کسر، پژوهش‌های ساده علوم و تقویت مسئولیت‌پذیری فردی.",
    goals: [
      "درک عمیق متن و خلاصه‌گویی شفاهی و کتبی",
      "تسلط کاربردی بر ضرب، تقسیم پایه و کسرها",
      "تمرین گفت‌وگوی محترمانه و کار تیمی",
    ],
    sampleActivities: ["پروژه کوچک کتاب‌سازی", "آزمایش‌های ساده علوم", "ایستگاه‌های حل مسئله (نمونه)"],
    isPlaceholder: true,
  },
  {
    id: "grade-4",
    gradeTitle: "پایه چهارم ابتدایی",
    cycleLabel: "دوره دوم ابتدایی",
    ageRangeNote: "شروع دوره دوم ابتدایی",
    overview:
      "گسترش تفکر منطقی، یادگیری پژوهش‌محور در علوم و مطالعات اجتماعی و تقویت مهارت بیان و انشا.",
    goals: [
      "نگارش منسجم و پرورش خلاقیت در انشا و بیان",
      "تقویت استدلال ریاضی در اعداد بزرگ و هندسه پایه",
      "شناخت بیشتر محیط زیست، فرهنگ ایرانی و کار گروهی",
    ],
    sampleActivities: ["ارائه کلاسی پروژه‌های گروهی", "کارگاه کاردستی و هندسه", "زنگ مطالعه کتابخانه (نمونه)"],
    isPlaceholder: true,
  },
  {
    id: "grade-5",
    gradeTitle: "پایه پنجم ابتدایی",
    cycleLabel: "دوره دوم ابتدایی",
    ageRangeNote: "تعمیق مهارت‌های پژوهشی و تفکر",
    overview:
      "توسعه مهارت برنامه‌ریزی درسی، آزمایش‌های تحلیلی علوم، حل مسائل چندمرحله‌ای ریاضی و تقویت خودباوری.",
    goals: [
      "خوانش انتقادی متن و تقویت مهارت نگارش ساختارمند",
      "درک نسبت، تناسب، درصد و مسائل چندمرحله‌ای",
      "تقویت عادت مطالعه مستقل و مدیریت زمان تکالیف",
    ],
    sampleActivities: ["آزمایشگاه علوم کاربردی", "روزنامه دیواری و نویسندگی", "نشست‌های گفت‌وگو و مهارت زندگی (نمونه)"],
    isPlaceholder: true,
  },
  {
    id: "grade-6",
    gradeTitle: "پایه ششم ابتدایی",
    cycleLabel: "دوره دوم ابتدایی",
    ageRangeNote: "آماده‌سازی جامع برای ورود به متوسطه اول",
    overview:
      "جمع‌بندی و تثبیت مفاهیم دوره ابتدایی، تقویت استدلال، آمادگی روحی برای دوره متوسطه و رشد شخصیت مستقل.",
    goals: [
      "تسلط جامع بر مفاهیم کلیدی فارسی، ریاضی و علوم",
      "توسعه مهارت تحلیل مسئله، پژوهش و کار آزمایشگاهی",
      "ایجاد آمادگی عاطفی و تحصیلی برای مقطع بعدی",
    ],
    sampleActivities: ["کارگاه پژوهش و ارائه علمی", "فعالیت‌های تفکر و خلاقیت", "برنامه‌های هدایت تحصیلی پایه (نمونه)"],
    isPlaceholder: true,
  },
];

export const CORE_SKILLS = [
  {
    title: "سواد خواندن، نوشتن و بیان",
    description: "تقویت روان‌خوانی، درک مطلب، املای صحیح و اعتمادبه‌نفس در بیان شفاهی.",
  },
  {
    title: "تفکر منطقی و ریاضی کاربردی",
    description: "درک مفهومی اعداد، هندسه و حل مسئله با ابزارهای ملموس و تمرین تدریجی.",
  },
  {
    title: "پرسشگری و علوم تجربی",
    description: "آشنایی با مشاهده علمی، آزمایش‌های ایمن و کنجکاوی هدفمند درباره طبیعت.",
  },
  {
    title: "مهارت‌های اجتماعی و ادب",
    description: "احترام متقابل، کار گروهی، مسئولیت‌پذیری و مدیریت هیجانات در جمع همسالان.",
  },
  {
    title: "خلاقیت، هنر و مطالعه آزاد",
    description: "پرورش ذوق هنری، کاردستی، داستان‌پردازی و عادت شیرین کتاب‌خوانی.",
  },
];

export const EXTRACURRICULAR_SAMPLES = [
  { title: "کارگاه علوم و خلاقیت دست‌ورزی", tag: "برنامه مکمل نمونه — نیازمند تایید مدرسه" },
  { title: "باشگاه کتاب‌خوانی و قصه‌گویی", tag: "برنامه مکمل نمونه — نیازمند تایید مدرسه" },
  { title: "آموزش بازی‌های فکری و شطرنج پایه", tag: "برنامه مکمل نمونه — نیازمند تایید مدرسه" },
  { title: "فعالیت‌های ورزشی و تندرستی گروهی", tag: "برنامه مکمل نمونه — نیازمند تایید مدرسه" },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "classrooms",
    title: "کلاس‌های درس روشن و استاندارد",
    category: "فضای آموزشی",
    description:
      "کلاس‌هایی با نور طبیعی مناسب، چیدمان ارگونومیک میز و صندلی متناسب با قد دانش‌آموزان ابتدایی و تجهیزات کمک‌آموزشی.",
    parentTip: "نکته کاربردی برای والدین: ظرفیت و جزئیات تجهیزاتی هر کلاس در زمان بازدید حضوری اطلاع‌رسانی می‌شود.",
    image: "/images/facility-classroom.webp",
    imageAlt: "کتاب‌های درسی و گچ پای تخته کلاس درس نمونه",
    statusNote: "عکس نمونه — جزئیات و عکس واقعی کلاس‌ها پس از تایید مدرسه درج می‌شود",
  },
  {
    id: "library",
    title: "کتابخانه و اتاق مطالعه",
    category: "فضای فرهنگی",
    description:
      "مجموعه‌ای از کتاب‌های داستان، علمی مصور و دایره‌المعارف‌های کودک و نوجوان در فضایی آرام برای زنگ مطالعه.",
    parentTip: "نکته کاربردی برای والدین: امانت کتاب و فهرست کتاب‌های متناسب با هر پایه با راهنمایی آموزگار انجام می‌شود.",
    image: "/images/facility-library.webp",
    imageAlt: "کتابخانه روشن مدرسه با قفسه‌های کتاب و میزهای مطالعه",
    statusNote: "عکس نمونه — عکس و فهرست نهایی پس از تایید مدرسه درج می‌شود",
  },
  {
    id: "sports-yard",
    title: "حیاط و فضای ورزشی ایمن",
    category: "فضای ورزشی",
    description:
      "فضای باز با کف‌سازی مناسب برای بازی‌های گروهی، زنگ ورزش و فعالیت‌های حرکتی ایمن تحت نظارت مربی.",
    parentTip: "نکته کاربردی برای والدین: کفش ورزشی مناسب برای زنگ ورزش در ابتدای سال اعلام می‌شود.",
    image: "/images/facility-sports-yard.webp",
    imageAlt: "زمین چمن و دروازه فوتبال ورزشی در فضای باز آفتابی",
    statusNote: "عکس نمونه — ابعاد و تصاویر واقعی مدرسه پس از تایید درج می‌شود",
  },
  {
    id: "science-lab",
    title: "آزمایشگاه علوم و کارگاه خلاقیت",
    category: "کارگاه و پژوهش",
    description:
      "فضای مجهز به ابزارهای آزمایشگاهی ایمن ویژه دوره ابتدایی برای تجربه عملی مفاهیم علوم، اندازه‌گیری و کاردستی.",
    parentTip: "نکته کاربردی برای والدین: تمام فعالیت‌های کارگاهی با رعایت نکات ایمنی و نظارت مربی انجام می‌شود.",
    image: "/images/facility-science-lab.webp",
    imageAlt: "میکروسکوپ و تجهیزات آزمایشگاهی علوم در کارگاه مدرسه",
    statusNote: "عکس نمونه — فهرست تجهیزات واقعی پس از تایید درج می‌شود",
  },
  {
    id: "prayer-hall",
    title: "نمازخانه و سالن برنامه‌های پرورشی",
    category: "فضای پرورشی",
    description:
      "محیطی تمیز، آرام و دلنشین برای برگزاری مراسم‌های مذهبی، مناسبت‌های تربیتی و نشست‌های فرهنگی دانش‌آموزان.",
    parentTip: "نکته کاربردی برای والدین: حضور دانش‌آموزان در برنامه‌های پرورشی متناسب با سن و با فضای صمیمی برنامه‌ریزی می‌شود.",
    image: "/images/facility-prayer-hall.webp",
    imageAlt: "نمای فضای آرام نمازخانه با پنجره‌های رنگی و فرش سنتی",
    statusNote: "عکس نمونه — پس از تایید مدیریت با عکس نمازخانه مدرسه جایگزین می‌شود",
  },
  {
    id: "campus-services",
    title: "ساختمان اصلی و فضاهای خدماتی",
    category: "فضاهای عمومی و ایمنی",
    description:
      "محیط ورودی کنترل‌شده، بوفه یا آبخوری بهداشتی، اتاق بهداشت و فضای انتظار ایمن برای تحویل و تحول دانش‌آموزان.",
    parentTip: "نکته کاربردی برای والدین: زمان‌بندی تردد و ضوابط سرویس ایاب‌وذهاب هنگام ثبت‌نام اعلام می‌گردد.",
    image: "/images/school-building.webp",
    imageAlt: "ساختمان آموزشی با درختان سبز و محوطه آفتابی",
    statusNote: "عکس نمونه — نمای واقعی ساختمان مدرسه پس از تایید منتشر می‌شود",
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: "st-1",
    displayTitle: "مدیریت دبستان (نام پس از تایید درج می‌شود)",
    roleLabel: "مدیر دبستان",
    roleCategory: "مدیریت و معاونت",
    summary:
      "راهبری کلان آموزشی و پرورشی، نظارت بر کیفیت محیط امن مدرسه و ارتباط مستمر با انجمن اولیا و مربیان. [اطلاعات فردی، مدرک و سوابق پس از تایید رسمی درج می‌شود]",
    isPlaceholder: true,
  },
  {
    id: "st-2",
    displayTitle: "معاونت آموزشی (نام پس از تایید درج می‌شود)",
    roleLabel: "معاون آموزشی",
    roleCategory: "مدیریت و معاونت",
    summary:
      "برنامه‌ریزی درسی پایه‌های اول تا ششم، هماهنگی فعالیت‌های کلاسی و پشتیبانی از آموزگاران. [جایگاه نمونه تا دریافت مشخصات رسمی]",
    isPlaceholder: true,
  },
  {
    id: "st-3",
    displayTitle: "معاونت پرورشی و فرهنگی (نام پس از تایید درج می‌شود)",
    roleLabel: "معاون پرورشی",
    roleCategory: "مشاوره و امور تربیتی",
    summary:
      "طراحی فعالیت‌های فرهنگی، مناسبتی، اردوهای آموزشی و تقویت مهارت‌های اجتماعی دانش‌آموزان. [جایگاه نمونه]",
    isPlaceholder: true,
  },
  {
    id: "st-4",
    displayTitle: "مشاوره مدرسه (نام پس از تایید درج می‌شود)",
    roleLabel: "مشاور و راهنمای دانش‌آموز",
    roleCategory: "مشاوره و امور تربیتی",
    summary:
      "همراهی با دانش‌آموزان در سازگاری با محیط مدرسه، انگیزه تحصیلی و گفت‌وگوهای راهنمایی برای والدین. [جایگاه نمونه]",
    isPlaceholder: true,
  },
  {
    id: "st-5",
    displayTitle: "آموزگاران دوره اول ابتدایی (پایه‌های اول تا سوم)",
    roleLabel: "کادر آموزگاری دوره اول",
    roleCategory: "آموزگاران",
    summary:
      "تیم آموزگاری ویژه سال‌های نخست دبستان با تمرکز بر سواد پایه، ریاضی ملموس و فضای عاطفی امن. [اسامی پس از تایید مدرسه درج می‌شود]",
    isPlaceholder: true,
  },
  {
    id: "st-6",
    displayTitle: "آموزگاران دوره دوم ابتدایی (پایه‌های چهارم تا ششم)",
    roleLabel: "کادر آموزگاری دوره دوم",
    roleCategory: "آموزگاران",
    summary:
      "تیم آموزگاری دوره دوم با تمرکز بر تفکر تحلیلی، پژوهش دانش‌آموزی و آماده‌سازی برای مقطع متوسطه اول. [اسامی پس از تایید مدرسه درج می‌شود]",
    isPlaceholder: true,
  },
  {
    id: "st-7",
    displayTitle: "مربیان تخصصی ورزش، هنر و آزمایشگاه",
    roleLabel: "مربیان فوق‌برنامه و مهارت",
    roleCategory: "آموزگاران",
    summary:
      "همکاران تخصصی برای برگزاری زنگ ورزش، کارگاه علوم و فعالیت‌های خلاقیت. [اسامی پس از تایید درج می‌شود]",
    isPlaceholder: true,
  },
  {
    id: "st-8",
    displayTitle: "واحد پذیرش، امور اداری و بهداشت مدرسه",
    roleLabel: "کادر اجرایی و پشتیبانی",
    roleCategory: "کادر اجرایی",
    summary:
      "پاسخ‌گویی به خانواده‌ها، امور ثبت‌نام و مراقبت از ایمنی و سلامت محیط روزانه مدرسه. [اطلاعات تکمیلی پس از تایید درج می‌شود]",
    isPlaceholder: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "نمای ساختمان و فضای سبز (نمونه)",
    category: "فضای مدرسه",
    caption: "عکس نمونه نمای بیرونی ساختمان آموزشی و محوطه سبز (جایگزین با عکس تاییدشده مدرسه).",
    alt: "ساختمان آموزشی با درختان سبز و محوطه آفتابی",
    image: "/images/school-building.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC0 — بدون داده شخصی دانش‌آموز",
  },
  {
    id: "gal-2",
    title: "فضای کلاس‌های دوره اول و دوم (نمونه)",
    category: "کلاس‌ها",
    caption: "عکس نمونه از کتاب‌های درسی، میز و تخته کلاس درس.",
    alt: "کتاب‌های درسی و گچ پای تخته کلاس درس",
    image: "/images/facility-classroom.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC0",
  },
  {
    id: "gal-3",
    title: "هم‌کلاسی‌ها در زنگ مطالعه و کتاب‌خوانی (نمونه)",
    category: "فعالیت‌ها",
    caption: "عکس مرجع کار گروهی دانش‌آموزان و اشتیاق به یادگیری.",
    alt: "سه دانش‌آموز دبستانی با لباس فرم آبی در حال مطالعه کتاب کنار هم",
    image: "/images/hero-students.webp",
    width: 980,
    height: 352,
    consentNote: "عکس مرجع طراحی بسته — بدون درج نام یا هویت واقعی دانش‌آموز",
  },
  {
    id: "gal-4",
    title: "کتابخانه و ایستگاه کتاب‌خوانی (نمونه)",
    category: "فضای مدرسه",
    caption: "عکس نمونه سالن مطالعه روشن با قفسه‌های کتاب و میزهای چوبی.",
    alt: "کتابخانه روشن مدرسه با قفسه‌های کتاب و میزهای مطالعه",
    image: "/images/facility-library.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC BY 4.0",
  },
  {
    id: "gal-5",
    title: "آزمایشگاه علوم و دست‌ورزی (نمونه)",
    category: "کلاس‌ها",
    caption: "عکس نمونه میکروسکوپ و میز آزمایشگاه برای فعالیت‌های علمی.",
    alt: "میکروسکوپ آزمایشگاهی در کارگاه علوم",
    image: "/images/facility-science-lab.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC BY-SA 4.0",
  },
  {
    id: "gal-6",
    title: "حیاط و زمین ورزشی مدرسه (نمونه)",
    category: "فضای مدرسه",
    caption: "عکس نمونه زمین چمن و فضای ورزشی روباز برای زنگ ورزش.",
    alt: "زمین ورزشی و دروازه فوتبال در روز آفتابی",
    image: "/images/facility-sports-yard.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC0",
  },
  {
    id: "gal-7",
    title: "جشنواره نشاط و کارگاه هنر (نمونه)",
    category: "مناسبت‌ها و رویدادها",
    caption: "عکس نمونه مدادهای رنگی شاد ویژه برنامه‌های هنری و نشاط مدرسه.",
    alt: "مدادهای رنگی روی پس‌زمینه زرد روشن",
    image: "/images/news-celebration.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC0",
  },
  {
    id: "gal-8",
    title: "آماده‌سازی لوازم و استقبال از سال تحصیلی (نمونه)",
    category: "مناسبت‌ها و رویدادها",
    caption: "عکس نمونه دفترچه یادداشت و مداد آماده شروع سال تحصیلی جدید.",
    alt: "دفترچه و مداد روی میز چوبی مدرسه",
    image: "/images/news-registration.webp",
    width: 800,
    height: 500,
    consentNote: "عکس نمونه با مجوز آزاد CC0",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "ثبت‌نام",
    question: "روند پیش‌ثبت‌نام در دبستان پسرانه آفتاب چگونه است؟",
    answer:
      "خانواده‌های گرامی ابتدا درخواست اولیه خود را در صفحه «ثبت‌نام آنلاین» ثبت می‌کنند تا زمان بازدید حضوری و گفت‌وگوی آشنایی هماهنگ شود. توجه داشته باشید فرم فعلی وب‌سایت نسخه نمایشی است و اتصال به سامانه رسمی پذیرش در مرحله بعدی انجام می‌شود.",
    relatedRoute: "/admissions",
    relatedLabel: "مشاهده صفحه ثبت‌نام",
    isPlaceholder: false,
  },
  {
    id: "faq-2",
    category: "ثبت‌نام",
    question: "چه مدارکی برای ثبت‌نام نهایی نیاز است؟",
    answer:
      "فهرست کامل مدارک مصوب (مانند شناسنامه دانش‌آموز و والدین، کارت واکسیناسیون، گواهی سنجش سلامت ویژه پایه اول و پرونده تحصیلی برای پایه‌های بالاتر) پس از تایید دفتر مدرسه در بخش مدارک صفحه ثبت‌نام نهایی می‌شود. بخش‌هایی که هنوز تایید نشده‌اند با برچسب «نیازمند تکمیل توسط مدرسه» مشخص شده‌اند.",
    relatedRoute: "/admissions",
    relatedLabel: "بررسی مدارک نمونه",
    isPlaceholder: true,
  },
  {
    id: "faq-3",
    category: "ثبت‌نام",
    question: "چگونه وضعیت درخواست ثبت‌نام را پیگیری کنیم؟",
    answer:
      "با کد پیگیری که پس از ثبت درخواست دریافت می‌کنید و چهار رقم پایانی شماره همراه ولی، می‌توانید در صفحه «پیگیری ثبت‌نام» وضعیت نمونه را مشاهده کنید. کدهای آزمایشی در آن صفحه برای تست قرار دارند.",
    relatedRoute: "/admissions/tracking",
    relatedLabel: "ورود به صفحه پیگیری",
    isPlaceholder: false,
  },
  {
    id: "faq-4",
    category: "برنامه آموزشی",
    question: "دبستان آفتاب چه پایه‌هایی را پوشش می‌دهد؟",
    answer:
      "در ساختار نمونه، پایه‌های اول تا ششم ابتدایی (دوره اول و دوره دوم) معرفی شده‌اند. ظرفیت دقیق هر پایه برای سال تحصیلی پیش‌رو پس از اعلام مدیریت مدرسه نهایی می‌شود.",
    relatedRoute: "/programs",
    relatedLabel: "مشاهده پایه‌ها و برنامه‌ها",
    isPlaceholder: true,
  },
  {
    id: "faq-5",
    category: "برنامه آموزشی",
    question: "ساعت حضور دانش‌آموزان و برنامه فوق‌برنامه به چه شکل است؟",
    answer:
      "ساعات دقیق آغاز و پایان مدرسه و فهرست کلاس‌های فوق‌برنامه پس از تصویب شورای مدرسه در آغاز سال تحصیلی اعلام می‌شود. در بخش برنامه‌ها می‌توانید سرفصل‌های عمومی و نمونه فوق‌برنامه‌ها را ببینید.",
    relatedRoute: "/programs",
    relatedLabel: "برنامه‌های آموزشی",
    isPlaceholder: true,
  },
  {
    id: "faq-6",
    category: "ارتباط با مدرسه",
    question: "برای بازدید حضوری از فضای مدرسه و کلاس‌ها چگونه هماهنگ کنیم؟",
    answer:
      "از طریق صفحه «تماس با ما» می‌توانید پیام درخواست بازدید بفرستید یا پس از درج شماره تلفن رسمی مدرسه، با دفتر پذیرش تماس بگیرید.",
    relatedRoute: "/contact",
    relatedLabel: "تماس و درخواست بازدید",
    isPlaceholder: false,
  },
  {
    id: "faq-7",
    category: "شهریه",
    question: "میزان شهریه و شرایط پرداخت اقساطی چگونه است؟",
    answer:
      "مبلغ مصوب شهریه سال تحصیلی جدید تابع ضوابط رسمی ابلاغی است و تا زمان تایید رسمی مدرسه، هیچ مبلغ واقعی در سایت منتشر نمی‌شود. صفحه شهریه در پنل والدین صرفاً ساختار نمایشی اقساط و پرداخت را نشان می‌دهد.",
    relatedRoute: "/parents/tuition",
    relatedLabel: "نمای نمایشی شهریه",
    isPlaceholder: true,
  },
  {
    id: "faq-8",
    category: "خدمات والدین",
    question: "پنل والدین چه امکاناتی در اختیار خانواده‌ها قرار می‌دهد؟",
    answer:
      "در نسخه کامل، والدین می‌توانند اعلان‌های مدرسه، تقویم رویدادها، وضعیت اقساط شهریه و گفت‌وگو با آموزگار را در محیطی اختصاصی دنبال کنند. در این فاز فرانت‌اند، تمامی بخش‌های پنل با داده نمایشی قابل مشاهده است.",
    relatedRoute: "/parents/login",
    relatedLabel: "ورود به پنل نمایشی والدین",
    isPlaceholder: false,
  },
];

export const MOCK_TRACKING_RECORDS: AdmissionTrackingRecord[] = [
  {
    code: "AFT-1405-101",
    parentPhoneLast4: "1234",
    studentAlias: "دانش‌آموز نمونه الف (داده آزمایشی)",
    grade: "پایه اول ابتدایی",
    status: "pending_review",
    statusLabel: "در انتظار بررسی",
    updatedJalali: "۲۴ آذر ۱۴۰۵",
    note: "درخواست پیش‌ثبت‌نام نمایشی شما ثبت شده و در نوبت بررسی دفتر پذیرش است.",
    checklist: [
      { label: "ثبت فرم اولیه درخواست", done: true },
      { label: "بررسی مدارک اولیه توسط پذیرش", done: false },
      { label: "هماهنگی زمان بازدید و گفت‌وگو", done: false },
    ],
  },
  {
    code: "AFT-1405-102",
    parentPhoneLast4: "5678",
    studentAlias: "دانش‌آموز نمونه ب (داده آزمایشی)",
    grade: "پایه سوم ابتدایی",
    status: "needs_documents",
    statusLabel: "نیازمند تکمیل مدارک",
    updatedJalali: "۲۲ آذر ۱۴۰۵",
    note: "لطفاً تصویر کارنامه سال گذشته یا فرم انتقال (مدرک نمونه) را در مراجعه حضوری تحویل دهید.",
    checklist: [
      { label: "ثبت فرم اولیه درخواست", done: true },
      { label: "ارائه مدارک تکمیلی", done: false },
      { label: "تایید نهایی ثبت‌نام", done: false },
    ],
  },
  {
    code: "AFT-1405-103",
    parentPhoneLast4: "9012",
    studentAlias: "دانش‌آموز نمونه ج (داده آزمایشی)",
    grade: "پایه دوم ابتدایی",
    status: "initial_approved",
    statusLabel: "تأیید اولیه",
    updatedJalali: "۲۰ آذر ۱۴۰۵",
    note: "تأیید اولیه انجام شده است. برای تکمیل پرونده حضوری با دفتر پذیرش هماهنگ کنید.",
    checklist: [
      { label: "ثبت فرم اولیه درخواست", done: true },
      { label: "بررسی مدارک و گفت‌وگوی آشنایی", done: true },
      { label: "تکمیل نهایی پرونده در مدرسه", done: false },
    ],
  },
  {
    code: "AFT-1405-104",
    parentPhoneLast4: "3456",
    studentAlias: "دانش‌آموز نمونه د (داده آزمایشی)",
    grade: "پایه پنجم ابتدایی",
    status: "completed",
    statusLabel: "تکمیل‌شده",
    updatedJalali: "۱۸ آذر ۱۴۰۵",
    note: "ثبت‌نام نمایشی تکمیل شده است. اطلاعات کلاسی پیش از آغاز سال تحصیلی اطلاع‌رسانی می‌شود.",
    checklist: [
      { label: "ثبت فرم اولیه درخواست", done: true },
      { label: "بررسی مدارک و گفت‌وگوی آشنایی", done: true },
      { label: "ثبت‌نام قطعی در پایه موردنظر", done: true },
    ],
  },
];

export const MOCK_PARENT_STUDENT = {
  studentAlias: "علی محمدی (دانش‌آموز فرضی / داده نمایشی)",
  gradeLabel: "پایه سوم ابتدایی — کلاس نمونه",
  academicYear: "۱۴۰۵–۱۴۰۶ (نمایشی)",
  attendanceNote: "وضعیت حضور و غیاب نمونه — نیازمند اتصال سامانه مدرسه",
  unreadNotifications: 2,
  upcomingEventsCount: 3,
};

export const MOCK_TUITION_INSTALLMENTS: TuitionInstallment[] = [
  {
    id: "ins-1",
    title: "قسط اول — پیش‌پرداخت ثبت‌نام (مبلغ نمونه)",
    dueDateJalali: "۱۵ شهریور ۱۴۰۵",
    amountDemo: "مبلغ نمونه آزمایشی (پس از تصویب اعلام می‌شود)",
    status: "paid",
    statusLabel: "پرداخت‌شده (نمایشی)",
    receiptCodeDemo: "DEMO-RCPT-8410",
  },
  {
    id: "ins-2",
    title: "قسط دوم — نیم‌سال اول (مبلغ نمونه)",
    dueDateJalali: "۳۰ آذر ۱۴۰۵",
    amountDemo: "مبلغ نمونه آزمایشی (تعیین توسط مدرسه)",
    status: "pending",
    statusLabel: "در انتظار پرداخت (نمایشی)",
  },
  {
    id: "ins-3",
    title: "قسط سوم — نیم‌سال دوم (مبلغ نمونه)",
    dueDateJalali: "۱۵ بهمن ۱۴۰۵",
    amountDemo: "مبلغ نمونه آزمایشی (تعیین توسط مدرسه)",
    status: "pending",
    statusLabel: "سررسید آتی (نمایشی)",
  },
];

export const MOCK_TEACHER_THREADS: TeacherThread[] = [
  {
    id: "th-1",
    teacherRoleTitle: "آموزگار محترم پایه سوم (حساب نمایشی)",
    subject: "پیگیری فعالیت‌های کتاب‌خوانی و تکالیف هفته",
    gradeLabel: "پایه سوم ابتدایی",
    lastUpdatedJalali: "۲۴ آذر ۱۴۰۵",
    unreadCount: 1,
    messages: [
      {
        id: "m-1",
        sender: "teacher",
        senderTitle: "آموزگار پایه سوم (نمایشی)",
        body: "سلام و وقت بخیر. در این هفته تمرکز ما بر روان‌خوانی درس جدید و تمرین الگوهای ضرب بوده است. پیشنهاد می‌شود روزی ۱۰ دقیقه مطالعه آزاد با کتاب داستان داشته باشند.",
        sentAtJalali: "۲۳ آذر ۱۴۰۵ — ۱۰:۱۵",
        read: true,
      },
      {
        id: "m-2",
        sender: "parent",
        senderTitle: "ولی دانش‌آموز (شما)",
        body: "سلام و خداقوت. سپاسگزارم؛ آیا برای تمرین‌های ریاضی نیاز به کاربرگ اضافی هست یا تمرین‌های کتاب کافی است؟",
        sentAtJalali: "۲۳ آذر ۱۴۰۵ — ۱۶:۴۰",
        read: true,
      },
      {
        id: "m-3",
        sender: "teacher",
        senderTitle: "آموزگار پایه سوم (نمایشی)",
        body: "تمرین‌های کتاب کاملاً کافی است و در کلاس هم مرور گروهی انجام می‌دهیم.",
        sentAtJalali: "۲۴ آذر ۱۴۰۵ — ۰۸:۳۰",
        read: false,
      },
    ],
  },
  {
    id: "th-2",
    teacherRoleTitle: "واحد امور پرورشی و مشاوره (حساب نمایشی)",
    subject: "هماهنگی برنامه اردوی علمی / بازدید فرهنگی",
    gradeLabel: "عمومی دوره اول",
    lastUpdatedJalali: "۱۹ آذر ۱۴۰۵",
    unreadCount: 0,
    messages: [
      {
        id: "m-4",
        sender: "teacher",
        senderTitle: "معاون پرورشی (نمایشی)",
        body: "با سلام. فرم رضایت‌نامه برنامه‌های فرهنگی پس از نهایی شدن تاریخ توسط مدرسه از طریق این پنل اطلاع‌رسانی خواهد شد.",
        sentAtJalali: "۱۹ آذر ۱۴۰۵ — ۱۱:۰۰",
        read: true,
      },
    ],
  },
];
