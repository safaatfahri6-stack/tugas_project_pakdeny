"use client"

import {
  onSnapshot,
  collection,
  query,
  where,
  type CollectionReference,
  type Query
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useFirestore } from '../provider';

export function useCollection<T>(path: string, options?: {
  where?: [string, "==", string]
}) {
  const firestore = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore) {
      setLoading(false);
      return;
    }

    let colRef: CollectionReference | Query = collection(firestore, path);

    if (options?.where) {
      colRef = query(colRef, where(options.where[0], options.where[1], options.where[2]));
    }
    
    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ ...doc.data() as T, id: doc.id }));
      setData(docs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, path, options]);

  return { data, loading };
}
