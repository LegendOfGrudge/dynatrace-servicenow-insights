import React from 'react';
import { useMemo } from 'react';
import {
  Flex,
  Container,
} from '@dynatrace/strato-components/layouts';
import { ProgressCircle } from '@dynatrace/strato-components/content';
import { Heading } from '@dynatrace/strato-components/typography';
import { TitleBar } from '@dynatrace/strato-components-preview/layouts';
import { Chip, ChipOwnProps } from '@dynatrace/strato-components-preview/content';
import {
  SimpleTableV2,
  type SimpleTableV2ColumnDef,
} from '@dynatrace/strato-components-preview/tables';
import { useAppFunction } from '@dynatrace-sdk/react-hooks';

interface Incident {
  number: string;
  category: string;
  description: string;
  sys_created_on: string;
  severity: string;
  priority: string;
  state: string;
}

export const Incidents = () => {
  const result = useAppFunction<Incident[]>({
    name: 'get-incidents'
  });

  const data = useMemo(() => {
  if (!result?.data) return [];

  return result.data.map(item => ({
      number: item.number,
      category: item.category,
      sys_created_on: item.sys_created_on,
      state: item.state,
      severity: item.severity,
      priority: item.priority,
      description: item.description
    }));
  }, [result]);

  const columns = useMemo<SimpleTableV2ColumnDef<(typeof data)[number]>[]>(
    () => [
      {
        header: 'Incident',
        accessor: 'number',
        id: 'number',
      },
      {
        header: 'Category',
        accessor: 'category',
        id: 'category',
      },
      {
        header: 'Created On',
        accessor: 'sys_created_on',
        id: 'sys_created_on',
      },
      {
        header: 'State',
        accessor: 'state',
        id: 'state',
      },
      {
        header: 'Severity',
        accessor: 'severity',
        id: 'severity',
      },
      {
        header: 'Priority',
        accessor: 'priority',
        id: 'priority',
      },
      {
        header: 'Description',
        accessor: 'description',
        id: 'description',
      },
    ],
    []
  );

  return (
    <Flex flexDirection="column" padding={32}>
      <TitleBar>
        <TitleBar.Title>Incidents</TitleBar.Title>
      </TitleBar>
      {result.isLoading && <ProgressCircle />}
      {result.data && (
        <SimpleTableV2 columns={columns} data={data} />
      )}
    </Flex>
  );
};