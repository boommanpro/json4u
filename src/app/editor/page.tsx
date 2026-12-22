import SiteSunsetBanner from "@/components/SiteSunsetBanner";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import MainPanel from "@/containers/editor/panels/MainPanel";
import SideNav from "@/containers/editor/sidenav";

// 设置动态渲染模式以支持静态导出
export const dynamic = "force-static";

export default async function Page() {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full w-full flex-col">
        <SiteSunsetBanner />
        <div className="flex min-h-0 flex-1">
          <SideNav />
          <Separator orientation="vertical" />
          <MainPanel />
        </div>
      </div>
    </TooltipProvider>
  );
}
