/// <reference types="react-native" />

declare module 'lodash' {
  export function uniqBy<T>(collection: T[] | null | undefined, iteratee?: string): T[];
  export function uniqBy<T, U>(collection: T[] | null | undefined, iteratee?: (item: T) => U): T[];
}

declare module 'moment' {
  interface Moment {
    format(format?: string): string;
    fromNow(): string;
    valueOf(): number;
    toDate(): Date;
  }
  function moment(inp?: string | number | Date): Moment;
  export default moment;
}

declare module 'crypto-js' {
  const CryptoJS: {
    AES: {
      encrypt: (data: string, key: string) => {toString: () => string};
      decrypt: (cipherText: string, key: string) => {toString: (enc: unknown) => string};
    };
    enc: {Utf8: {parse: (s: string) => unknown; stringify: (v: unknown) => string}};
    [key: string]: unknown;
  };
  export default CryptoJS;
}

declare module 'react-native-indicators' {
  import {Component} from 'react';
  import {ViewStyle} from 'react-native';
  export interface UIActivityIndicatorProps {
    color?: string;
    size?: number;
    style?: ViewStyle;
  }
  export class UIActivityIndicator extends Component<UIActivityIndicatorProps> {}
  export class DotIndicator extends Component<{color?: string; count?: number; size?: number; style?: ViewStyle}> {}
}

declare module '@react-native-async-storage/async-storage' {
  const AsyncStorage: {
    getItem: (key: string) => Promise<string | null>;
    setItem: (key: string, value: string) => Promise<void>;
    removeItem: (key: string) => Promise<void>;
    clear: () => Promise<void>;
  };
  export default AsyncStorage;
}

