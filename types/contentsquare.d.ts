// Definisikan struktur tuple untuk perintah-perintah yang umum
type ContentsquareCommand =
  | ["trackPageview", string]
  | ["send", string, object?]
  | ["identify", string]
  | [string, ...any[]]; // Fallback untuk perintah kustom lainnya

declare global {
  interface Window {
    _uxa: ContentsquareCommand[];
  }
}
