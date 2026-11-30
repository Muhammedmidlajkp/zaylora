/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_INDEXABLE?: string;
  readonly VITE_WA_NUMBER?: string;
  readonly VITE_DEMO_MODE?: string;
  readonly VITE_API_MODE?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
