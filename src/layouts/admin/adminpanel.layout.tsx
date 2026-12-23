import ThemeToggle from "@/components/theme-toggle/ThemeToggle";
import type { PropsWithChildren } from "react";

const AdminLayout = ({ children }: PropsWithChildren) => {
    return (<>
        <div>
            {children}
            <ThemeToggle />
        </div>
    </>);
}

export default AdminLayout;