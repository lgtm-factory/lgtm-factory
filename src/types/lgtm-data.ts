export type InputData = {
  emoji: string;
  text: string;
  color: string;
};

export type DesignInfo = {
  author: string;
  description: string;
  editableFields: string[];
};

type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

/**
 * 画像生成のオプション（`workers-og` の `ImageResponse` に渡す値）
 * 以前の `next/og` の `ImageResponseOptions` と同じ書き方ができます。
 */
export type ImageResponseOptions = {
  width?: number;
  height?: number;
  emoji?:
    | "twemoji"
    | "openmoji"
    | "blobmoji"
    | "noto"
    | "fluent"
    | "fluentFlat";
  fonts?: {
    name: string;
    data: ArrayBuffer;
    weight?: FontWeight;
    style?: "normal" | "italic";
  }[];
  debug?: boolean;
  status?: number;
  statusText?: string;
  headers?: Record<string, string>;
};

export type GetLgtmDataResult = {
  designInfo: DesignInfo;
  element: JSX.Element;
  options: ImageResponseOptions;
};

export type GetLgtmData = (inputData: InputData) => Promise<GetLgtmDataResult>;
