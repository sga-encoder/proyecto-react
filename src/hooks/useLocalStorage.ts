import { useState } from "react";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";

const storageProvider = new LocalStorageProvider();

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = storageProvider.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading from localStorage for key "${key}":`, error);
            return initialValue;
        }
    });

    const setValue = (value: T) => {
        try {
            setStoredValue(value);
            storageProvider.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error writing to localStorage for key "${key}":`, error);
        }
    };

    return [storedValue, setValue];
}
