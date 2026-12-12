import "react";

// Satori は `tw` 属性で Tailwind CSS のクラスを受け取れる
declare module "react" {
  interface HTMLAttributes<T> {
    tw?: string;
  }
  interface SVGAttributes<T> {
    tw?: string;
  }
}
