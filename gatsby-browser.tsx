import './src/styles/global.css';
import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { NavigationProvider } from "./src/context/NavigationProvider";
import theme from "./src/theme";
import { GatsbyBrowser } from 'gatsby';

/**
 * Wrap the gatsby app in ThemeProvider and NavigationProvider so that any component
 * in the app can consume MUI theme and navigation context state.
 */
export const wrapRootElement: GatsbyBrowser['wrapRootElement'] = ({ element }) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <NavigationProvider>{element}</NavigationProvider>
  </ThemeProvider>
);