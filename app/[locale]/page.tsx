import { setRequestLocale } from "next-intl/server";
import { ScrollSequence } from "@/components/system/ScrollSequence";
import { HomeSections } from "@/components/sections/HomeSections";

type Props = {
  params: { locale: string };
};

export default function HomePage({ params }: Props) {
  setRequestLocale(params.locale);

  return (
    <ScrollSequence>
      <HomeSections />
    </ScrollSequence>
  );
}
