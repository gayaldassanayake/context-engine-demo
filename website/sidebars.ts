import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Choreo Context Engine',
      collapsed: false,
      items: ['context-problem', 'context-engine'],
    },
    {
      type: 'category',
      label: 'The Demo: HHM Consulting',
      collapsed: false,
      items: [
        'scenario',
        'engine-vs-document-search',
        {
          type: 'category',
          label: 'Connect your agent',
          link: {type: 'doc', id: 'connect/index'},
          items: ['connect/ballerina-agent', 'connect/python-agent'],
        },
      ],
    },
  ],
};

export default sidebars;
