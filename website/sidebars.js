"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var sidebars = {
    docsSidebar: [
        {
            type: 'category',
            label: 'Choreo Context Engine',
            collapsed: false,
            items: [{ type: 'doc', id: 'overview', label: 'Overview' }, 'context-problem', 'context-engine'],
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
                    label: 'Connect Your Agent',
                    link: { type: 'doc', id: 'connect/index' },
                    items: ['connect/choreo-labs-agent', 'connect/python-agent'],
                },
            ],
        },
    ],
};
exports.default = sidebars;
