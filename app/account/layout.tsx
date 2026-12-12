import SideNavigation from "@/app/_components/SideNavigation";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({children}: LayoutProps) {
  return (
    <div className="grid h-full gap-12 max-md:grid-cols-1! max-md:content-start max-md:gap-6" style={{ gridTemplateColumns: "16rem 1fr" }}>
      <SideNavigation />
      <div className="py-1 max-md:min-w-0">{children}</div>
    </div>
  );
}
