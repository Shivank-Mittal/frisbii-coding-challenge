export interface TableColumn<T> {
  key: string;
  columnName: keyof T;
  format?: 'date' | 'currency' | 'badge' | 'text';
}
