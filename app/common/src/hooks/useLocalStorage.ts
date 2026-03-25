import { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage';

/**
 * Hook para manipular localStorage com estado React
 * @param key Chave para armazenar o valor
 * @param initialValue Valor inicial caso não exista no localStorage
 * @param options Opções de armazenamento
 * @returns [storedValue, setValue, removeValue]
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: { session?: boolean; expiry?: number } = {}
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  // Estado para armazenar o valor atual
  const [storedValue, setStoredValue] = useState<T>(() => {
    // Obtém o valor do localStorage ou usa o valor inicial
    const item = getStorageItem<T>(key, options);
    return item !== null ? item : initialValue;
  });

  // Função para atualizar o valor no estado e no localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Permite que o valor seja uma função como o setState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      // Salva no estado
      setStoredValue(valueToStore);
      
      // Salva no localStorage
      setStorageItem(key, valueToStore, options);
    } catch (error) {
      console.error(`Erro ao salvar ${key} no localStorage:`, error);
    }
  };

  // Função para remover o valor do localStorage
  const removeValue = () => {
    try {
      // Remove do localStorage
      removeStorageItem(key, options);
      
      // Redefine para o valor inicial
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Erro ao remover ${key} do localStorage:`, error);
    }
  };

  // Efeito para sincronizar o estado quando o localStorage é alterado em outra aba/janela
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.storageArea === (options.session ? sessionStorage : localStorage)) {
        try {
          // Se o item foi removido
          if (e.newValue === null) {
            setStoredValue(initialValue);
            return;
          }

          // Atualiza o estado com o novo valor
          const newValue = JSON.parse(e.newValue);
          setStoredValue(newValue.value);
        } catch (error) {
          console.error(`Erro ao processar alteração de armazenamento para ${key}:`, error);
        }
      }
    };

    // Adiciona o listener para o evento storage
    window.addEventListener('storage', handleStorageChange);

    // Remove o listener quando o componente é desmontado
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key, initialValue, options.session]);

  return [storedValue, setValue, removeValue];
}