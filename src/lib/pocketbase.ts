import PocketBase from 'pocketbase';

const pbUrl = (import.meta.env.VITE_PB_URL as string) || 'http://127.0.0.1:8090';
export const pb = new PocketBase(pbUrl);

// keep auth in localStorage automatically
pb.autoCancellation(false);
