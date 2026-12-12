import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/shadcn-ui/sheet";
import ImageForm from "./ImageForm";
import { DesignInfo } from "@/types/lgtm-data";

type ImageInfoModalProps = {
  theme: string;
};

function ImageInfoModal(props: ImageInfoModalProps) {
  const [designInfo, setDesignInfo] = useState<DesignInfo | null>(null);

  useEffect(() => {
    let ignore = false;
    fetch(`/api/v1/design-info?theme=${encodeURIComponent(props.theme)}`)
      .then((response) => response.json())
      .then((data: DesignInfo) => {
        if (!ignore) setDesignInfo(data);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [props.theme]);

  return (
    <Sheet>
      <SheetTrigger>
        <div className="flex h-full w-full cursor-pointer items-center hover:opacity-80 sm:aspect-square">
          <img
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            src={`/api/v1/lgtm-images?theme=${props.theme}`}
            alt={props.theme}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      </SheetTrigger>
      <SheetContent className="space-y-4 p-0 pt-8">
        <SheetHeader className="space-y-2 px-4">
          <SheetTitle className="text-2xl font-semibold">
            {props.theme}
          </SheetTitle>
          <p className="text-sm">{designInfo?.description}</p>
        </SheetHeader>
        <ImageForm theme={props.theme} info={designInfo} />
      </SheetContent>
    </Sheet>
  );
}

export default ImageInfoModal;
