// Цены, размеры, описания и фотографии каталога.
export const studio = {
  name: 'ALFEROV ART STUDIO',
  telegram: 'ig_alferov',
  currency: 'RUB',
  maxQuantity: 99,
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
};

export const products = [
  {
    id: 'kimono',
    name: 'Кимоно',
    type: 'Футболка',
    color: 'Белый',
    colorHex: '#f4f3ef',
    price: 1990,
    photos: [
      { src: 'assets/kimono-front.webp', width: 1199, height: 1312, label: 'Спереди' },
      { src: 'assets/kimono-print.webp', width: 354, height: 446, label: 'Принт крупно' },
    ],
    tag: 'Футболка оверсайз',
    description: 'Белая футболка свободного кроя с чёрно-белым портретом в кимоно и вертикальной надписью.',
  },
  {
    id: 'wave',
    name: 'Волна',
    type: 'Футболка',
    color: 'Белый',
    colorHex: '#f4f3ef',
    price: 1990,
    photos: [
      { src: 'assets/wave-front.webp', width: 611, height: 772, label: 'Спереди' },
      { src: 'assets/wave-print.webp', width: 172, height: 188, label: 'Рисунок крупно' },
      { src: 'assets/wave-on-model.webp', width: 1080, height: 1440, label: 'На модели' },
    ],
    tag: 'Футболка оверсайз',
    description: 'Белая футболка с небольшим синим рисунком на груди. В узоре морская волна, солнце и звёзды.',
  },
  {
    id: 'oni',
    name: 'Они',
    type: 'Футболка',
    color: 'Белый',
    colorHex: '#f4f3ef',
    price: 1990,
    photos: [
      { src: 'assets/oni-front.webp', width: 1122, height: 1402, label: 'Спереди' },
      { src: 'assets/oni-back.webp', width: 1122, height: 1402, label: 'Со спины' },
      { src: 'assets/oni-on-model-front.webp', width: 561, height: 1402, label: 'На модели спереди' },
      { src: 'assets/oni-on-model-back.webp', width: 561, height: 1402, label: 'На модели сзади' },
    ],
    tag: 'Футболка оверсайз',
    description: 'Белая футболка с синей маской они на груди и крупной иллюстрацией на спине.',
  },
  {
    id: 'vice-city',
    name: 'Vice City',
    type: 'Куртка',
    color: 'Синий',
    colorHex: '#123d8d',
    price: null,
    sizes: [],
    photos: [
      { src: 'assets/vice-city-front.webp', width: 937, height: 1024, label: 'Спереди' },
      { src: 'assets/vice-city-back.webp', width: 590, height: 595, label: 'Со спины' },
      { src: 'assets/vice-city-on-model-front.webp', width: 769, height: 1024, label: 'На модели спереди' },
      { src: 'assets/vice-city-on-model-back.webp', width: 758, height: 1024, label: 'На модели сзади' },
      { src: 'assets/vice-city-zipper.webp', width: 590, height: 419, label: 'Молния' },
    ],
    tag: 'Куртка',
    description: 'Синяя куртка на молнии с белым кантом и надписью Vice City. На спине розовые пальмы и силуэт города.',
  },
  {
    id: 'wizard-cat',
    name: 'Кот-волшебник',
    type: 'Футболка',
    color: 'Белый',
    colorHex: '#f4f3ef',
    price: 1990,
    photos: [
      { src: 'assets/wizard-cat-shirt.webp', width: 1122, height: 1402, label: 'Спереди' },
      { src: 'assets/wizard-cat-print.webp', width: 1122, height: 1402, label: 'Принт крупно' },
    ],
    tag: 'Маленькое волшебство',
    description: 'Белая оверсайз-футболка с мини-принтом на груди. Кот в волшебной шляпе и надпись «My school Hogwarts». Из коллекции «Маленькое волшебство».',
  },
  {
    id: 'milk-express',
    name: 'Хогвартс-экспресс',
    type: 'Футболка',
    color: 'Молочный',
    colorHex: '#e7ddcd',
    price: 1990,
    photos: [
      { src: 'assets/milk-express.webp', width: 1440, height: 960, label: 'Спереди' },
      { label: 'Принт крупно', position: '50% 40%', zoom: 2.35 },
    ],
    tag: 'Маленькое путешествие',
    description: 'Тёплый молочный оттенок и акварельный поезд, который увозит в любимую историю. Для тех, у кого немного волшебства всегда с собой.',
  },
  {
    id: 'black-express',
    name: 'Зимний экспресс',
    type: 'Футболка',
    color: 'Чёрный',
    colorHex: '#292927',
    price: 1990,
    photos: [
      { src: 'assets/black-express.webp', width: 1440, height: 960, label: 'Спереди' },
      { label: 'Принт крупно', position: '50% 40%', zoom: 2.35 },
    ],
    tag: 'В ожидании волшебства',
    description: 'Красный поезд, огни в окнах и снежные детали на глубоком чёрном фоне. Маленькое напоминание о том, как приятно ждать чуда.',
  },
  {
    id: 'leviosa',
    name: 'Вингардиум Левиоса',
    type: 'Футболка',
    color: 'Чёрный',
    colorHex: '#292927',
    price: 1990,
    photos: [
      { src: 'assets/leviosa.webp', width: 1199, height: 1312, label: 'Спереди' },
      { label: 'Принт крупно', position: '50% 32%', zoom: 2.1 },
    ],
    tag: 'Немного легче обычного',
    description: 'Лёгкое акварельное перо и знакомое заклинание. Сдержанный принт с особенным смыслом для тех, кто узнаёт его с первого взгляда.',
  },
];

export const getProductSizes = product => product.sizes ?? studio.sizes;

const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: studio.currency, maximumFractionDigits: 0,
});
export const formatPrice = value => value === null ? 'Цена по запросу' : priceFormat.format(value);
