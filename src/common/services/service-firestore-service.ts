/**
 * Fetch service types from Firestore (e.g. Electrician, Plumber).
 * Used for provider registration and profile service selection.
 */
import firestore from '@react-native-firebase/firestore';
import type { Service } from '../data/models/domain';
import Logger from './log-service';

const COLLECTION = 'services';
const LOG_TAG = 'service-firestore-service';

function generateUuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** Firestore document shape for a service. */
interface ServiceDoc {
  name: string;
  description?: string;
  iconUrl?: string;
  displayOrder: number;
  isActive: boolean;
  basePrice?: number;
  priceUnit?: 'fixed' | 'hourly';
  createdAt: string;
  updatedAt?: string;
}

function docToService(id: string, data: Record<string, unknown> | undefined): Service | null {
  if (!data || typeof data.name !== 'string') return null;
  const d = data as unknown as ServiceDoc;
  return {
    id,
    name: d.name ?? '',
    description: d.description,
    iconUrl: d.iconUrl,
    displayOrder: typeof d.displayOrder === 'number' ? d.displayOrder : 0,
    isActive: Boolean(d.isActive),
    basePrice: d.basePrice,
    priceUnit: d.priceUnit,
    createdAt: typeof d.createdAt === 'string' ? d.createdAt : '',
    updatedAt: d.updatedAt,
  };
}

/**
 * Fetch all active services from Firestore, ordered by displayOrder.
 * Returns list suitable for dropdowns: { label: name, value: id }.
 */
export async function getActiveServices(): Promise<Array<{ label: string; value: string }>> {
  try {
    const snapshot = await firestore()
      .collection(COLLECTION)
      .where('isActive', '==', true)
      .orderBy('displayOrder', 'asc')
      .get();

    const list: Service[] = [];
    snapshot.forEach(doc => {
      const s = docToService(doc.id, doc.data());
      if (s) list.push(s);
    });
    list.sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
    return list.map(s => ({ label: s.name, value: s.id }));
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return [];
  }
}

/**
 * Fetch all active services as domain Service[] (for use where full model is needed).
 */
export async function getActiveServicesList(): Promise<Service[]> {
  try {
    const snapshot = await firestore()
      .collection(COLLECTION)
      .where('isActive', '==', true)
      .orderBy('displayOrder', 'asc')
      .get();

    const list: Service[] = [];
    snapshot.forEach(doc => {
      const s = docToService(doc.id, doc.data());
      if (s) list.push(s);
    });
    list.sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
    return list;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return [];
  }
}
