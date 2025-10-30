import type { DataSource } from 'typeorm';

import { AppDataSource } from './data-source';

type GlobalWithDataSource = typeof globalThis & {
  __appDataSource?: DataSource;
  __appDataSourcePromise?: Promise<DataSource>;
};

const globalWithDataSource = globalThis as GlobalWithDataSource;

export async function getDataSource(): Promise<DataSource> {
  if (AppDataSource.isInitialized) {
    return AppDataSource;
  }

  if (
    globalWithDataSource.__appDataSource &&
    globalWithDataSource.__appDataSource.isInitialized
  ) {
    return globalWithDataSource.__appDataSource;
  }

  if (!globalWithDataSource.__appDataSourcePromise) {
    globalWithDataSource.__appDataSourcePromise = AppDataSource.initialize()
      .then((dataSource) => {
        globalWithDataSource.__appDataSource = dataSource;
        return dataSource;
      })
      .catch((error) => {
        globalWithDataSource.__appDataSourcePromise = undefined;
        throw error;
      });
  }

  return globalWithDataSource.__appDataSourcePromise;
}

export async function withDataSource<T>(
  handler: (dataSource: DataSource) => Promise<T>
): Promise<T> {
  const dataSource = await getDataSource();
  return handler(dataSource);
}
