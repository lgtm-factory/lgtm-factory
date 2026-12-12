import { Button } from "@/components/shadcn-ui/button";
import { siteUrl } from "@/lib/site-url";
import { Download } from "lucide-react";

type DownloadButtonProps = {
  url: string;
};

function DownloadButton(props: DownloadButtonProps) {
  return (
    <Button asChild className="flex-1" variant="outline">
      <a href={siteUrl + props.url} download="lgtm-image">
        <Download className="mr-2 h-5 w-5" /> Download
      </a>
    </Button>
  );
}

export default DownloadButton;
