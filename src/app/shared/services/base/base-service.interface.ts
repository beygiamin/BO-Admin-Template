import { Result } from '../../models/result..interface';

export interface BaseServiceInterface<T> {
  get(route: string, filter?: any): Promise<Result<T>>;
  // post(): void;
  // put(): void;
  // delete(): void;
  // get(): void;
}
