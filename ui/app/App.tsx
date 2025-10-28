import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { AppHeader, Page } from '@dynatrace/strato-components-preview/layouts';
import { Home } from './pages/Home';
import { Incidents } from './pages/Incidents';
import { Problems } from './pages/Problems';
import { Changes } from './pages/Changes';

export const App = () => {
  return (
    <Page>
      <Page.Header>
        <AppHeader>
          <AppHeader.NavItems>
            <AppHeader.AppNavLink as={Link} to="/" />
            <AppHeader.NavItem as={Link} to="/incidents">
              Incidents
            </AppHeader.NavItem>
            <AppHeader.NavItem as={Link} to="/problems">
              Problems
            </AppHeader.NavItem>
            <AppHeader.NavItem as={Link} to="/changes">
              Changes
            </AppHeader.NavItem>
          </AppHeader.NavItems>
        </AppHeader>
      </Page.Header>
      <Page.Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/changes" element={<Changes />} />
        </Routes>
      </Page.Main>
    </Page>
  );
};
