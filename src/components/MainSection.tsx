import { themeNames } from "@/lib/themes.generated";
import ImageInfoModal from "./ImageInfoModal";

function MainSection() {
  return (
    <section>
      <div className="mx-auto grid w-fit gap-x-3 gap-y-6 px-16 sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
        {themeNames.map((theme: string) => {
          return <ImageInfoModal theme={theme} key={theme} />;
        })}
      </div>
    </section>
  );
}

export default MainSection;
