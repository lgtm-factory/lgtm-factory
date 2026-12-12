import { siteMetadata } from "./constants";

/** コピー・ダウンロード用の URL の起点（本番は常に公開 URL、開発中は手元の URL） */
export const siteUrl = import.meta.env.DEV
  ? window.location.origin
  : siteMetadata.SITE_URL;
