import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'index',
    'context-engine',
    'scenario',
    'where-the-engine-helps',
    {
      type: 'category',
      label: 'Connect your agent',
      link: {type: 'doc', id: 'connect/index'},
      items: ['connect/ballerina-agent', 'connect/python-agent'],
    },
  ],
};

export default sidebars;
