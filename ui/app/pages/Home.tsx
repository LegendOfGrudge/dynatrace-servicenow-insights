import React from "react";

import { useCurrentTheme } from "@dynatrace/strato-components/core";
import { Flex } from "@dynatrace/strato-components/layouts";
import {
  Heading,
  Paragraph,
  Strong,
} from "@dynatrace/strato-components/typography";
import { Card } from "../components/Card";

export const Home = () => {
  const theme = useCurrentTheme();
  return (
    <Flex flexDirection="column" alignItems="center" padding={32}>
      <img
        src="./assets/Dynatrace_Logo.svg"
        alt="Dynatrace Logo"
        width={150}
        height={150}
        style={{ paddingBottom: 32 }}
      ></img>

      <Heading>Welcome To ServiceNow Insights</Heading>
      <Paragraph>
        Here you can explore incidents, problems, and changes.
      </Paragraph>
      <Paragraph>
        For more information, check out the
        following:
      </Paragraph>

      <Flex gap={48} paddingTop={64} flexFlow="wrap">
        <Card
          href="/incidents"
          inAppLink
          imgSrc={
            theme === "light" ? "./assets/warning.png" : "./assets/warning_dark.png"
          }
          name="Incidents"
        />
        <Card
          href="/problems"
          inAppLink
          imgSrc={
            theme === "light" ? "./assets/problem.png" : "./assets/problem_dark.png"
          }
          name="Problems"
        />
        <Card
          href="/"
          inAppLink
          imgSrc={
            theme === "light" ? "./assets/change.png" : "./assets/change_dark.png"
          }
          name="Changes"
        />
      </Flex>
    </Flex>
  );
};
