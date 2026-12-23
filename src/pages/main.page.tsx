import { Outlet } from "@tanstack/react-router";
import MainLayout from "../layouts/main/main.layout";

const MainPage = () => {
    return (
        <>
            <MainLayout>
                <Outlet />
            </MainLayout>
        </>);
}

export default MainPage;