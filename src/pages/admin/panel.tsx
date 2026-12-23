import { Outlet } from "@tanstack/react-router";
import AdminLayout from "../../layouts/admin/adminpanel.layout";

const AdminPages = () => {
    return (<>
        <AdminLayout>
            <Outlet />
        </AdminLayout>
    </>);
}

export default AdminPages;