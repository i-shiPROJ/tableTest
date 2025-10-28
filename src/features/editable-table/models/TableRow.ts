export interface TableRow {
  id: number;
  steName: string;
  isActual: boolean;
  priceEndDate: string | null;
  priceNotNds: number | null;
  nds: number | null;
  price: number | null;
  fillEndDate: string;
}