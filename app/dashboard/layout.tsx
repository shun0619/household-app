"use client";

import { ReactNode, useState, useEffect } from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import Header from "../../components/layout/header";
import Sidebar from "../../components/layout/sidebar";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { theme } from "@/app/theme/theme";
import { Suspense } from "react";

const drawerWidth = 240;

export default function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  return (
    <AppRouterCacheProvider>
      <Suspense fallback={null}>
        <ThemeProvider theme={theme}>
          <Box
            sx={{
              display: { md: "flex" },
              bgcolor: "grey.100",
              minHeight: "100vh",
            }}
          >
            <CssBaseline />

            <Header drawerWidth={drawerWidth} onToggle={handleDrawerToggle} />

            <Sidebar
              drawerWidth={drawerWidth}
              mobileOpen={mobileOpen}
              handleDrawerClose={handleDrawerClose}
              handleDrawerTransitionEnd={handleDrawerTransitionEnd}
            />

            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                width: { md: `calc(100% - ${drawerWidth}px)` },
              }}
            >
              <Toolbar />
              {children}
            </Box>
          </Box>
        </ThemeProvider>
      </Suspense>
    </AppRouterCacheProvider>
  );
}
