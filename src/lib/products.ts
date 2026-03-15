export interface Product {
  code: string;
  name: string;
  country: string;
  flag: string;
  price: number;
  processingTime: string;
  formSteps: number;
  stripePriceId?: string;
}

export const products: Product[] = [
  {
    code: 'esta',
    name: 'ESTA',
    country: 'United States',
    flag: '🇺🇸',
    price: 79,
    processingTime: '24-48h',
    formSteps: 5,
    stripePriceId: 'price_1TAuGGGIYeWQHu92PiQ5Jxna',
  },
  {
    code: 'eta-uk',
    name: 'ETA',
    country: 'United Kingdom',
    flag: '🇬🇧',
    price: 69,
    processingTime: '24-48h',
    formSteps: 3,
    stripePriceId: 'price_1TB4JTGIYeWQHu92CffQHpoV',
  },
  {
    code: 'ave-canada',
    name: 'AVE',
    country: 'Canada',
    flag: '🇨🇦',
    price: 59,
    processingTime: '24-48h',
    formSteps: 2,
    stripePriceId: 'price_1TB4IJGIYeWQHu92ZLa6oPBG',
  },
  {
    code: 'evisitor',
    name: 'eVisitor',
    country: 'Australia',
    flag: '🇦🇺',
    price: 59,
    processingTime: '48-72h',
    formSteps: 3,
    stripePriceId: 'price_1TB4KdGIYeWQHu92MOmQY47b',
  },
  {
    code: 'nzeta',
    name: 'NZeTA',
    country: 'New Zealand',
    flag: '🇳🇿',
    price: 59,
    processingTime: '48-72h',
    formSteps: 3,
    stripePriceId: 'price_1TB4LlGIYeWQHu928RiURSQu',
  },
  {
    code: 'sri-lanka',
    name: 'ETA',
    country: 'Sri Lanka',
    flag: '🇱🇰',
    price: 49,
    processingTime: '24-48h',
    formSteps: 2,
    stripePriceId: 'price_SRI_LANKA_REPLACE_ME',
  },
];

export const PRODUCT_LABELS: Record<string, string> = {
  esta: 'ESTA — États-Unis',
  'eta-uk': 'ETA — Royaume-Uni',
  'ave-canada': 'AVE — Canada',
  evisitor: 'eVisitor — Australie',
  australia: 'eVisitor — Australie',
  nzeta: 'NZeTA — Nouvelle-Zélande',
  'new-zealand': 'NZeTA — Nouvelle-Zélande',
  'sri-lanka': 'ETA — Sri Lanka',
};

export function getProductByCode(code: string): Product | undefined {
  return products.find(p => p.code === code);
}

export function getProductLabel(code: string): string {
  return PRODUCT_LABELS[code] || code.toUpperCase();
}
