import { APP_NAME, AppLogo } from "../AppLogo";

function AuthHeader() {
  return (
    <header className="border-b border-zinc-200/80 bg-white lg:hidden">
      <div className="mx-auto flex w-full items-center gap-2.5 px-5 py-3.5">
        <AppLogo size={28} className="rounded-lg" alt="" />
        <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
          {APP_NAME}
        </span>
      </div>
    </header>
  );
}
export default AuthHeader;
