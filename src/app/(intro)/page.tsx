import IntroCanvas from "@/app/(intro)/_components/IntroCanvas";

export default function IntroPage() {
  return (
    <main className={"w-full h-dvh overflow-hidden"}>
      <h1 className={"sr-only"}>Intro</h1>
      <IntroCanvas />
    </main>
  );
}
