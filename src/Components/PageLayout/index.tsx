import ControlCard from "../ControlCard";

type Props = {
  icon: string;
  title: string;
  neasted?: boolean;
  info?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
};

/**
 * PageLayout - Wrapper component for pages with the navigation bar
 * Provides full-width navbar with centered content area
 */
const PageLayout = ({
  icon,
  title,
  neasted = false,
  info,
  children,
  fullWidth = false,
}: Props) => {
  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard icon={icon} title={title} neasted={neasted} info={info} />

      {/* Content area */}
      <div className="flex-1 flex justify-center px-6 py-5">
        <div className={fullWidth ? "w-full" : "w-full max-w-[1000px]"}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;

