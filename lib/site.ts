// Контакты и общие данные. Всё, что в [квадратных скобках], это заглушки, заменить на реальные данные.

export const SITE = {
  name: "Ильгам Кильдияров",
  firstName: "Ильгам",
  lastName: "Кильдияров",
  phone: "+79659295369",
  phoneDisplay: "+7 965 929-53-69",
  // Личная ссылка Ильгама в мессенджере MAX
  max: "https://max.ru/u/f9LHodD0cOIMII_e_vRxkDY1bhAsQ6HciIERAQnDxFvuITY5qKvFkR6PlzE",
  whatsapp: "https://wa.me/79659295369",
  telegram: "https://t.me/+79659295369",
  region: "северо-восток Башкортостана",
  regionIn: "на северо-востоке Башкортостана",
  district: "Салаватский район",
  address: "Башкортостан, Салаватский район, д. Чулпан, ул. Коммунаров, 19/4",
  street: "д. Чулпан, ул. Коммунаров, 19/4",
  branch: "Дуванский район, с. Месягутово, ул. Промышленная, 14",
  hours: "Ежедневно с 9:00 до 18:00, без выходных",
  // Склад в д. Чулпан, ул. Коммунаров, 19/4
  coords: { lat: 55.293284, lon: 58.11154 },
  // Юридические данные
  legalName: "ООО «УРАЛИМПЕРИЯ»",
  inn: "022201842123",
  instagram: "https://www.instagram.com/don.kildiarov/",
  instagramHandle: "@don.kildiarov",
  // Публичный адрес. На GitHub Pages его подставляет сборка.
  // Локально остаётся localhost, данные никуда не отправляются.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Префикс GitHub Pages (/имя-репозитория). Локально пустой.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function publicPath(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export const telLink = `tel:${SITE.phone}`;

export function waLink(text?: string) {
  return text ? `${SITE.whatsapp}?text=${encodeURIComponent(text)}` : SITE.whatsapp;
}

// Открыть адрес в Яндекс.Картах (поиск по адресу, там же можно построить маршрут)
export function mapLink(address: string) {
  return `https://yandex.ru/maps/?text=${encodeURIComponent(`Республика Башкортостан, ${address}`)}`;
}

// Точка склада в Чулпане. Метка по координатам, не по ближайшему селу.
const mapLon = SITE.coords.lon.toFixed(6);
const mapLat = SITE.coords.lat.toFixed(6);

// Центр карты и отдельная метка заданы одной и той же точкой склада.
export const yandexMapSrc = `https://yandex.ru/map-widget/v1/?ll=${mapLon}%2C${mapLat}&z=17&l=map&pt=${mapLon}%2C${mapLat}%2Cpm2rdm`;

export function warehouseMapLink() {
  const { lat, lon } = SITE.coords;
  return `https://yandex.ru/maps/?ll=${lon.toFixed(6)}%2C${lat.toFixed(6)}&z=17&pt=${lon.toFixed(6)}%2C${lat.toFixed(6)}%2Cpm2rdm&text=${encodeURIComponent(SITE.address)}`;
}
