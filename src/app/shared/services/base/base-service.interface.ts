import { Result } from '../../models/result..interface';

export interface BaseServiceInterface<T> {
  get(route: string, filter?: any): Promise<Result<T>>;
  post<T, B>(route: string, body: B): Promise<Result<T>>;
  // put(): void;
  deleteOneByID(route: string, id: number): Promise<Result<string>>;
  // get(): void;
}
