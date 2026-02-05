import 'lucide-react-native';

declare module 'lucide-react-native' {
  interface LucideProps {
    color?: string;
    height?: number;
    width?: number;
    strokeWidth?: number;
    style?: unknown;
  }
}
