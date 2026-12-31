import ThemeToggle from "@/components/theme-toggle/ThemeToggle";
import type { PropsWithChildren } from "react";

const DashboardLayout = ({ children }: PropsWithChildren) => {
    return (<>
        <div>
            {children}
            <ThemeToggle />
        </div>
    </>);
}

export default DashboardLayout;