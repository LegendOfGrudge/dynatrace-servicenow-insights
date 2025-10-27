import React from 'react';
import {
  Flex,
  Container,
} from '@dynatrace/strato-components/layouts';
import { ProgressCircle } from '@dynatrace/strato-components/content';
import { Heading } from '@dynatrace/strato-components/typography';
import { TitleBar } from '@dynatrace/strato-components-preview/layouts';
import { Chip, ChipOwnProps } from '@dynatrace/strato-components-preview/content';
import { useAppFunction } from '@dynatrace-sdk/react-hooks';

interface Incident {
  number: string;
  description: string;
  opened_at: string;
}

export const Incidents = () => {
  const result = useAppFunction<Incident[]>({
    name: 'get-incidents'
  });

  return (
    <Flex flexDirection="column" padding={32}>
      <TitleBar>
        <TitleBar.Title>Incidents</TitleBar.Title>
      </TitleBar>
      {result.isLoading && <ProgressCircle />}
      {result.data && (
        <Flex flexDirection="column" gap={16}>
          {result.data.map(({ number, description, opened_at }) => (
            <Container key={opened_at}>
              <Flex flexDirection="column" gap={8}>
                <Heading level={5}>{number}</Heading>
                <Chip size="condensed">{new Date(opened_at).toUTCString()}</Chip>
                <Chip>{description}</Chip>
              </Flex>
            </Container>
          ))}
        </Flex>
      )}
    </Flex>
  );
};