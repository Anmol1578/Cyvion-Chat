import { APP_NAME, AppLogo } from "../AppLogo";

const pillars = [
  {
    title: "Real-time delivery",
    description: "Messages and live online presence stay synchronized as you type.",
  },
  {
    title: "Media in full clarity",
    description: "Share photos and videos directly inside any conversation.",
  },
  {
    title: "Private by design",
    description: "Authenticated sessions managed securely through Clerk.",
  },
];

export function AuthHeroPanel() {
  return (
    <aside className="hidden w-[48%] shrink-0 flex-col justify-between border-r border-zinc-200/90 bg-[#F7F7F5] px-12 py-10 lg:flex xl:px-16 xl:py-12">
      {/* Top brand mark */}
      <div className="flex items-center gap-2.5">
        <AppLogo size={30} className="rounded-lg" alt="" />
        <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
          {APP_NAME}
        </span>
      </div>

      {/* Editorial centerpiece */}
      <div className="my-auto max-w-md py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
          Private Messaging
        </p>

        <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.12] tracking-tight text-zinc-900 xl:text-[2.85rem]">
          Thoughtful conversations,{" "}
          <span className="font-editorial text-[1.12em] font-normal italic text-zinc-700">
            effortlessly in sync.
          </span>
        </h1>

        <p className="mt-4 text-[15px] leading-relaxed text-zinc-500">
          A calm, focused space to message your contacts, share media, and stay
          connected without the noise.
        </p>

        <div className="mt-10 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {pillars.map((item) => (
            <div key={item.title} className="py-3.5">
              <p className="text-[13.5px] font-semibold text-zinc-900">
                {item.title}
              </p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle footer */}
      <p className="text-xs text-zinc-400">
        &copy; {new Date().getFullYear()} {APP_NAME}
      </p>
    </aside>
  );
}
