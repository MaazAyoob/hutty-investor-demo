/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_INVESTOR_DEMO?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_API_URL?: string;
  readonly VITE_DEVELOPMENT_FULL_PDF_TESTING?: string;
  readonly DEVELOPMENT_FULL_PDF_TESTING?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
