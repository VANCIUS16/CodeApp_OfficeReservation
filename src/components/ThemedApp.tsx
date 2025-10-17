import { FluentProvider } from "@fluentui/react-components";
import { useTheme } from "../hooks/useTheme";
import { queryClient } from "../main";
import App from "../App";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";

export const ThemedApp = () => {
    const { theme } = useTheme();
    return(
        <FluentProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <App/>
                </BrowserRouter>
            </QueryClientProvider>
        </FluentProvider>
    );
}