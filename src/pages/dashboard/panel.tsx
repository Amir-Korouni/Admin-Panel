import DashboardLayout from "@/layouts/dashboard/dashboard-panel.layout";
import { Outlet } from "@tanstack/react-router";

const DashboardPage = () => {
    return (<>
        <DashboardLayout>
            <Outlet />
        </DashboardLayout>
    </>);
}

export default DashboardPage;