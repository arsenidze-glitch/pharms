import type { Brand, Category, Product, Review } from '@/lib/types'

export const categories: Category[] = [
  {
    slug: 'likarski-zasoby',
    name: 'Лікарські засоби',
    description:
      'Безрецептурні засоби для щоденних потреб і перевірена аптечна класика. Рецептурні препарати відпускаються лише за рецептом лікаря.',
    image: '/images/cat-medicines.png',
    subcategories: [
      { slug: 'bil-zastuda', name: 'Від болю та застуди' },
      { slug: 'travlennya', name: 'Травлення' },
      { slug: 'sertse-sudyny', name: 'Серце та судини' },
      { slug: 'alergiya', name: 'Алергія' },
    ],
  },
  {
    slug: 'vitaminy-bads',
    name: 'Вітаміни та БАДи',
    description:
      'Вітаміни, мінерали та харчові добавки від перевірених виробників. БАДи не є лікарськими засобами і не замінюють повноцінне харчування.',
    image: '/images/cat-vitamins.png',
    subcategories: [
      { slug: 'vitaminy', name: 'Вітаміни' },
      { slug: 'omega-3', name: 'Омега-3 та жирні кислоти' },
      { slug: 'immunitet', name: 'Імунітет' },
    ],
  },
  {
    slug: 'dogliad-za-shkiroyu',
    name: 'Догляд за шкірою',
    description:
      'Засоби для зволоження, очищення і захисту шкіри обличчя та тіла. Підберіть догляд за типом шкіри з допомогою наших фільтрів.',
    image: '/images/cat-skin.png',
    subcategories: [
      { slug: 'zvolozhennya', name: 'Зволоження' },
      { slug: 'ochyshchennya', name: 'Очищення' },
      { slug: 'sonzahyst', name: 'Сонцезахист' },
    ],
  },
  {
    slug: 'medtekhnika',
    name: 'Медтехніка',
    description:
      'Побутові медичні прилади для контролю здоров’я вдома: тонометри, пульсоксиметри та термометри з гарантією виробника.',
    image: '/images/cat-devices.png',
    subcategories: [
      { slug: 'tonometry', name: 'Тонометри' },
      { slug: 'pulsoksymetry', name: 'Пульсоксиметри' },
      { slug: 'termometry', name: 'Термометри' },
    ],
  },
  {
    slug: 'mama-i-malyk',
    name: 'Мама і малюк',
    description:
      'Гігієна, догляд і харчування для малюків. Вибирайте засоби з дитячими сертифікатами та зручною фасовкою.',
    image: '/images/cat-kids.png',
    subcategories: [
      { slug: 'dogliad-za-malykom', name: 'Догляд за малюком' },
      { slug: 'hyhiyena-malyka', name: 'Гігієна малюка' },
    ],
  },
  {
    slug: 'hyhiyena-rota',
    name: 'Гігієна порожнини рота',
    description:
      'Пасти, щітки та ополіскувачі для щоденної гігієни. Підбірка засобів із фтором та кальцієм для зміцнення емалі.',
    image: '/images/cat-hygiene.png',
    subcategories: [
      { slug: 'zubni-pasty', name: 'Зубні пасти' },
      { slug: 'zubni-shchitky', name: 'Зубні щітки' },
    ],
  },
]

export const brands: Brand[] = [
  {
    slug: 'nordvita',
    name: 'NordVita',
    country: 'Данія',
    description:
      'Вітаміни та харчові добавки з прозорим складом. Кожна партія проходить лабораторний контроль якості.',
  },
  {
    slug: 'cardiosense',
    name: 'CardioSense',
    country: 'Швейцарія',
    description:
      'Побутові тонометри та прилади для домашнього моніторингу тиску. Клінічно протестовані моделі з гарантією 3 роки.',
  },
  {
    slug: 'oxylite',
    name: 'OxyLite',
    country: 'Німеччина',
    description:
      'Компактні пульсоксиметри з яскравим дисплеєм і точними сенсорами для домашнього використання.',
  },
  {
    slug: 'tempflash',
    name: 'TempFlash',
    country: 'Південна Корея',
    description:
      'Безконтактні термометри з миттєвим вимірюванням та режимом тиші для нічного використання.',
  },
  {
    slug: 'dermaline',
    name: 'DermaLine',
    country: 'Франція',
    description:
      'Засоби для догляду за шкірою з церамідами та гіалуроновою кислотою. Створено разом із дерматологами.',
  },
  {
    slug: 'zdorovya-plus',
    name: 'Здоров’я+',
    country: 'Україна',
    description:
      'Вітчизняний виробник аптечних засобів безрецептурного відпуску. Доступні ціни та стабільна наявність.',
  },
  {
    slug: 'maliuk-care',
    name: 'Малюк Care',
    country: 'Польща',
    description:
      'Засоби гігієни для дітей з першого дня життя. Без спирту, барвників та ароматизаторів.',
  },
  {
    slug: 'dentalux',
    name: 'DentaLux',
    country: 'Італія',
    description:
      'Догляд за зубами та яснами з фтором і кальцієм. Пасти та щітки для щоденної гігієни всієї родини.',
  },
]

export const products: Product[] = [
  {
    slug: 'vitamin-d3-2000',
    name: 'Вітамін D3 2000 МО, 60 капсул',
    brandSlug: 'nordvita',
    sku: 'NV-D3-2000',
    categorySlug: 'vitaminy-bads',
    subcategorySlug: 'vitaminy',
    price: 289,
    oldPrice: 329,
    rating: 4.8,
    reviewsCount: 412,
    ratingDistribution: [330, 52, 17, 8, 5],
    image: '/images/p-vitd3.png',
    summary: 'Вітамін D3 у масляних капсулах для щоденної підтримки.',
    description:
      'Холекальциферол (вітамін D3) сприяє нормальному засвоєнню кальцію та підтриманню здоров’я кісток і м’язів. Капсули із середньоланцюговими тригліцеридами легко засвоюються. Приймайте по одній капсулі на день під час їжі.',
    badges: ['hit'],
    inStock: true,
    prescription: false,
    highlights: ['60 капсул на курс', 'Без цукру та глютену', 'Одна капсула на день'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Діюча речовина', value: 'Холекальциферол (D3)' },
          { label: 'Дозування', value: '2000 МО' },
          { label: 'Кількість', value: '60 капсул' },
          { label: 'Форма випуску', value: 'М’які капсули' },
        ],
      },
      {
        group: 'Зберігання',
        items: [
          { label: 'Умови', value: 'Зберігати при кімнатній температурі, недоступно для дітей' },
          { label: 'Термін придатності', value: '24 місяці' },
        ],
      },
    ],
    bundleWith: ['omega-3-1000'],
    createdAt: '2026-06-14',
    popularity: 98,
  },
  {
    slug: 'omega-3-1000',
    name: 'Омега-3 1000 мг, 120 капсул',
    brandSlug: 'nordvita',
    sku: 'NV-O3-1000',
    categorySlug: 'vitaminy-bads',
    subcategorySlug: 'omega-3',
    price: 410,
    rating: 4.7,
    reviewsCount: 318,
    ratingDistribution: [250, 40, 16, 7, 5],
    image: '/images/p-omega3.png',
    summary: 'Риб’ячий жир із EPA та DHA у зручних капсулах.',
    description:
      'Омега-3 жирні кислоти EPA та DHA входять до складу рибного жиру високого ступеня очистки. Капсули без запаху та з покриттям, що не відрижкується.',
    badges: [],
    inStock: true,
    prescription: false,
    highlights: ['120 капсул', 'Очищений від важких металів', 'Без запаху'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Склад на капсулу', value: 'Омега-3 1000 мг' },
          { label: 'Джерело', value: 'Риб’ячий жир' },
          { label: 'Кількість', value: '120 капсул' },
        ],
      },
      {
        group: 'Зберігання',
        items: [
          { label: 'Умови', value: 'Зберігати в прохолодному місці після відкриття' },
          { label: 'Термін придатності', value: '18 місяців' },
        ],
      },
    ],
    createdAt: '2026-09-02',
    popularity: 81,
  },
  {
    slug: 'tonometr-cs-210',
    name: 'Автоматичний тонометр на плече CardioSense CS-210',
    brandSlug: 'cardiosense',
    sku: 'CS-210',
    categorySlug: 'medtekhnika',
    subcategorySlug: 'tonometry',
    price: 1490,
    oldPrice: 1690,
    rating: 4.7,
    reviewsCount: 186,
    ratingDistribution: [140, 25, 12, 6, 3],
    image: '/images/p-tonometer.png',
    summary: 'Тонометр з манжетою універсального розміру та пам’яттю вимірювань.',
    description:
      'Автоматичний тонометр із манжетою 22–32 см. Пам’ять на 90 вимірювань з датою і часом, індикатор нерівномірного серцевого ритму та голосовий супровід. Гарантія 3 роки.',
    badges: ['sale'],
    inStock: true,
    prescription: false,
    highlights: ['Манжета 22–32 см', 'Пам’ять на 90 вимірювань', 'Гарантія 3 роки'],
    specs: [
      {
        group: 'Технічні характеристики',
        items: [
          { label: 'Метод вимірювання', value: 'Осцилометричний' },
          { label: 'Діапазон манжети', value: '22–32 см' },
          { label: 'Пам’ять', value: '90 вимірювань' },
          { label: 'Живлення', value: '4 батареї AAA або адаптер' },
        ],
      },
      {
        group: 'Комплектація',
        items: [
          { label: 'Вміст', value: 'Тонометр, манжета, інструкція, гарантійний талон' },
        ],
      },
    ],
    bundleWith: ['pulse-oximeter', 'termometr-ir3'],
    createdAt: '2026-03-20',
    popularity: 92,
  },
  {
    slug: 'pulse-oximeter',
    name: 'Пульсоксиметр на палець OxyLite Pro',
    brandSlug: 'oxylite',
    sku: 'OXL-PRO',
    categorySlug: 'medtekhnika',
    subcategorySlug: 'pulsoksymetry',
    price: 890,
    oldPrice: 990,
    rating: 4.5,
    reviewsCount: 74,
    ratingDistribution: [50, 13, 6, 3, 2],
    image: '/images/p-oximeter.png',
    summary: 'Компактний пульсоксиметр з OLED-дисплеєм і режимом сну.',
    description:
      'Пульсоксиметр вимірює частоту пульсу та насичення крові киснем. Обертовий OLED-дисплей, автоматичне вимкнення через 8 секунд після зняття з пальця.',
    badges: ['sale'],
    inStock: true,
    prescription: false,
    highlights: ['OLED-дисплей', 'Автовимкнення', 'Батареї в комплекті'],
    specs: [
      {
        group: 'Технічні характеристики',
        items: [
          { label: 'Діапазон SpO₂', value: '70–100%' },
          { label: 'Діапазон пульсу', value: '30–250 уд/хв' },
          { label: 'Дисплей', value: 'OLED, обертовий' },
          { label: 'Живлення', value: '2 батареї AAA' },
        ],
      },
    ],
    createdAt: '2026-05-11',
    popularity: 66,
  },
  {
    slug: 'termometr-ir3',
    name: 'Безконтактний інфрачервоний термометр TempFlash IR-3',
    brandSlug: 'tempflash',
    sku: 'TF-IR3',
    categorySlug: 'medtekhnika',
    subcategorySlug: 'termometry',
    price: 620,
    rating: 4.6,
    reviewsCount: 141,
    ratingDistribution: [100, 24, 10, 5, 2],
    image: '/images/p-thermometer.png',
    summary: 'Миттєве безконтактне вимірювання з режимом тиші.',
    description:
      'Інфрачервоний термометр вимірює температуру на відстані 3–5 см за одну секунду. Сигнал про підвищену температуру та пам’ять на 32 виміри.',
    badges: [],
    inStock: false,
    prescription: false,
    highlights: ['Вимірювання за 1 секунду', 'Режим тиші', 'Пам’ять на 32 виміри'],
    specs: [
      {
        group: 'Технічні характеристики',
        items: [
          { label: 'Метод', value: 'Інфрачервоний, безконтактний' },
          { label: 'Відстань', value: '3–5 см' },
          { label: 'Час вимірювання', value: '1 секунда' },
          { label: 'Пам’ять', value: '32 виміри' },
        ],
      },
    ],
    createdAt: '2026-10-05',
    popularity: 55,
  },
  {
    slug: 'krem-z-ceramidamy',
    name: 'Зволожувальний крем з церамідами та гіалуроновою кислотою',
    brandSlug: 'dermaline',
    sku: 'DL-CER-01',
    categorySlug: 'dogliad-za-shkiroyu',
    subcategorySlug: 'zvolozhennya',
    price: 548,
    rating: 4.6,
    reviewsCount: 97,
    ratingDistribution: [68, 17, 7, 3, 2],
    image: '/images/p-cream.png',
    summary: 'Легка емульсія для щоденного зволоження обличчя.',
    description:
      'Крем із трьома типами церамідів та гіалуроновою кислотою відновлює ліпідний бар’єр шкіри. Не містить парабенів і підходить для чутливої шкіри. Наносьте зранку та ввечері.',
    badges: ['new'],
    inStock: true,
    prescription: false,
    variantLabel: 'Об’єм',
    variants: [
      { id: '50', label: '50 мл', price: 548, available: true },
      { id: '15', label: '15 мл', price: 249, available: true },
      { id: '100', label: '100 мл', price: 892, oldPrice: 980, available: false },
    ],
    highlights: ['Без парабенів', 'Для чутливої шкіри', 'Легка текстура'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Тип шкіри', value: 'Сухий, чутливий' },
          { label: 'Ключові компоненти', value: 'Церамiди, гіалуронова кислота, пантенол' },
          { label: 'Форма', value: 'Емульсія' },
        ],
      },
    ],
    createdAt: '2026-11-18',
    popularity: 74,
  },
  {
    slug: 'ibuprofen-200',
    name: 'Ібупрофен 200 мг, 20 таблеток',
    brandSlug: 'zdorovya-plus',
    sku: 'ZP-IBU-200',
    categorySlug: 'likarski-zasoby',
    subcategorySlug: 'bil-zastuda',
    price: 96,
    rating: 4.5,
    reviewsCount: 1034,
    ratingDistribution: [760, 170, 58, 30, 16],
    image: '/images/p-ibuprofen.png',
    summary: 'Безрецептурний засіб від болю та жару. Перед застосуванням прочитайте інструкцію.',
    description:
      'Ібупрофен відпускається без рецепта. Таблетки у покритті зручно приймати після їжі. Не застосовуйте без консультації лікаря при виразковій хворобі, вагітності та порушеннях функції нирок.',
    badges: ['hit'],
    inStock: true,
    prescription: false,
    highlights: ['Без рецепта', 'Таблетки у покритті', 'Упаковка 20 шт.'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Діюча речовина', value: 'Ібупрофен 200 мг' },
          { label: 'Форма випуску', value: 'Таблетки, покриті оболонкою' },
          { label: 'Кількість', value: '20 таблеток' },
          { label: 'Відпуск', value: 'Без рецепта' },
        ],
      },
    ],
    createdAt: '2026-01-08',
    popularity: 95,
  },
  {
    slug: 'vologi-servetky-malyuk',
    name: 'Дитячі вологі серветки без спирту, 3 × 80 шт.',
    brandSlug: 'maliuk-care',
    sku: 'MC-WIPE-3',
    categorySlug: 'mama-i-malyk',
    subcategorySlug: 'hyhiyena-malyka',
    price: 99,
    rating: 4.9,
    reviewsCount: 58,
    ratingDistribution: [50, 5, 2, 1, 0],
    image: '/images/p-wipes.png',
    summary: 'М’які серветки з алое, без спирту та ароматизаторів.',
    description:
      'Серветки із 99% води та екстрактом алое. Підходять для щоденного догляду за шкірою малюка та мають дерматологічний висновок.',
    badges: ['new', 'hit'],
    inStock: true,
    prescription: false,
    variantLabel: 'Кількість упаковок',
    variants: [
      { id: '1', label: '1 упаковка', price: 99, available: true },
      { id: '3', label: '3 упаковки', price: 269, oldPrice: 297, available: true },
      { id: '6', label: '6 упаковок', price: 499, available: false },
    ],
    highlights: ['Без спирту', 'Екстракт алое', 'Дерматологічний висновок'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Склад', value: 'Вода, алое, пантенол' },
          { label: 'Кількість у пачці', value: '80 шт.' },
          { label: 'Вік', value: 'Від народження' },
        ],
      },
    ],
    createdAt: '2026-11-25',
    popularity: 70,
  },
  {
    slug: 'zubna-pasta-ftor',
    name: 'Зубна паста з фтором і кальцієм, 100 мл',
    brandSlug: 'dentalux',
    sku: 'DX-F100',
    categorySlug: 'hyhiyena-rota',
    subcategorySlug: 'zubni-pasty',
    price: 165,
    oldPrice: 189,
    rating: 4.4,
    reviewsCount: 230,
    ratingDistribution: [140, 52, 22, 11, 5],
    image: '/images/p-toothpaste.png',
    summary: 'Паста для зміцнення емалі з м’яким м’ятним смаком.',
    description:
      'Паста з фтором 1450 ppm та кальцієм допомагає зміцнювати емаль і захищати від карієсу. Ефективно очищає без абразивного ефекту.',
    badges: ['sale'],
    inStock: true,
    prescription: false,
    highlights: ['Фтор 1450 ppm', 'Кальцій для емалі', 'М’ятний смак'],
    specs: [
      {
        group: 'Основне',
        items: [
          { label: 'Об’єм', value: '100 мл' },
          { label: 'Концентрація фтору', value: '1450 ppm' },
          { label: 'Смак', value: 'М’ята' },
        ],
      },
    ],
    createdAt: '2026-04-02',
    popularity: 62,
  },
]

const reviewPool = [
  {
    author: 'Олена К.',
    text: 'Усе прийшло швидко й у повній комплектації. Упаковка цілісна, товар відповідає опису.',
  },
  {
    author: 'Андрій М.',
    text: 'Замовляю вже вдруге. Ціна краща, ніж у аптеках поруч, консультант відповіла на всі питання.',
  },
  {
    author: 'Марина Ш.',
    text: 'Користуюся щоденно вже місяць. Зручно, нічого зайвого, рекомендую.',
  },
  {
    author: 'Ігор Т.',
    text: 'Все як очікувалося. Мінус один бал тільки за довгу доставку до відділення.',
  },
  {
    author: 'Наталія Р.',
    text: 'Гарний варіант для всієї родини, зручна фасовка і зрозумілий склад.',
  },
  {
    author: 'Дмитро В.',
    text: 'Оформив замовлення в один клік, менеджер передзвонив і уточнив деталі. Дякую.',
  },
]

const reviewRatings = [5, 5, 4, 5]
const reviewDates = ['2026-11-28', '2026-11-12', '2026-10-30', '2026-10-09']

export const reviews: Review[] = products.flatMap((product, productIndex) =>
  reviewRatings.map((rating, reviewIndex) => {
    const pool = reviewPool[(productIndex + reviewIndex) % reviewPool.length]
    return {
      id: `${product.slug}-${reviewIndex + 1}`,
      productSlug: product.slug,
      author: pool.author,
      rating,
      publishedAt: reviewDates[reviewIndex],
      text: pool.text,
    }
  }),
)
