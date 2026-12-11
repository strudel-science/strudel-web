import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { NavigationProvider } from "./src/context/NavigationProvider";
import theme from "./src/theme";
import { GatsbySSR } from 'gatsby';

/**
 * Wrap the gatsby app in ThemeProvider and NavigationProvider so that any component
 * in the app can consume MUI theme and navigation context state.
 */
export const wrapRootElement: GatsbySSR['wrapRootElement'] = ({ element }) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <NavigationProvider>{element}</NavigationProvider>
  </ThemeProvider>
);

export const onRenderBody: GatsbySSR['onRenderBody'] = ({ setHeadComponents }) => {
  setHeadComponents([
    <link
      key="roboto-font"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css?family=Roboto:300,400,500&display=swap"
    />,
  ]);
};