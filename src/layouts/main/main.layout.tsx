import type { PropsWithChildren } from "react";

const MainLayout = ({ children }: PropsWithChildren) => {
    return (
        <>
            <div>
                {children}
            </div>
        </>
    );
}

export default MainLayout;
