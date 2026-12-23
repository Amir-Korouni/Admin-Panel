import { type PropsWithChildren } from "react";
import { ThemeProvider as ReactThemeProvider } from "next-themes";


const ThemeProvider = ({ children }: PropsWithChildren) => {
    return (
        <ReactThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
        >
            {children}
        </ReactThemeProvider>
    );
};

export default ThemeProvider;
