// Utilitários para manipulação de localStorage e sessionStorage

// Tipo para as opções de armazenamento
type StorageOptions = {
  // Se true, usa sessionStorage em vez de localStorage
  session?: boolean;
  // Se fornecido, o valor será expirado após o tempo especificado (em milissegundos)
  expiry?: number;
};

// Tipo para valores armazenados com expiração
type StorageValue<T> = {
  value: T;
  expiry?: number;
};

/**
 * Armazena um valor no localStorage ou sessionStorage
 * @param key Chave para armazenar o valor
 * @param value Valor a ser armazenado
 * @param options Opções de armazenamento
 */
export function setStorageItem<T>(
  key: string,
  value: T,
  options: StorageOptions = {}
): void {
  const storage = options.session ? sessionStorage : localStorage;
  const storageValue: StorageValue<T> = { value };

  // Adiciona tempo de expiração se fornecido
  if (options.expiry) {
    storageValue.expiry = Date.now() + options.expiry;
  }

  storage.setItem(key, JSON.stringify(storageValue));
}

/**
 * Recupera um valor do localStorage ou sessionStorage
 * @param key Chave do valor a ser recuperado
 * @param options Opções de armazenamento
 * @returns O valor armazenado ou null se não existir ou estiver expirado
 */
export function getStorageItem<T>(
  key: string,
  options: StorageOptions = {}
): T | null {
  const storage = options.session ? sessionStorage : localStorage;
  const item = storage.getItem(key);

  if (!item) return null;

  try {
    const storageValue = JSON.parse(item) as StorageValue<T>;

    // Verifica se o valor expirou
    if (storageValue.expiry && Date.now() > storageValue.expiry) {
      storage.removeItem(key);
      return null;
    }

    return storageValue.value;
  } catch (error) {
    // Se o valor não estiver no formato esperado, retorna null
    return null;
  }
}

/**
 * Remove um item do localStorage ou sessionStorage
 * @param key Chave do item a ser removido
 * @param options Opções de armazenamento
 */
export function removeStorageItem(
  key: string,
  options: StorageOptions = {}
): void {
  const storage = options.session ? sessionStorage : localStorage;
  storage.removeItem(key);
}

/**
 * Limpa todos os itens do localStorage ou sessionStorage
 * @param options Opções de armazenamento
 */
export function clearStorage(options: StorageOptions = {}): void {
  const storage = options.session ? sessionStorage : localStorage;
  storage.clear();
}

/**
 * Verifica se um item existe no localStorage ou sessionStorage
 * @param key Chave do item a ser verificado
 * @param options Opções de armazenamento
 * @returns true se o item existir e não estiver expirado, false caso contrário
 */
export function hasStorageItem(
  key: string,
  options: StorageOptions = {}
): boolean {
  return getStorageItem(key, options) !== null;
}

/**
 * Atualiza um item existente no localStorage ou sessionStorage
 * @param key Chave do item a ser atualizado
 * @param updateFn Função que recebe o valor atual e retorna o novo valor
 * @param options Opções de armazenamento
 * @returns true se o item foi atualizado, false se o item não existia
 */
export function updateStorageItem<T>(
  key: string,
  updateFn: (currentValue: T) => T,
  options: StorageOptions = {}
): boolean {
  const currentValue = getStorageItem<T>(key, options);

  if (currentValue === null) return false;

  const newValue = updateFn(currentValue);
  setStorageItem(key, newValue, options);
  return true;
}