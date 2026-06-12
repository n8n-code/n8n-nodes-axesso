import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { amzDescription } from './resources/amz';

export class Axesso implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Axesso',
                name: 'N8nDevAxesso',
                icon: { light: 'file:./axesso.svg', dark: 'file:./axesso.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Fetch Amazon product data via API.',
                defaults: { name: 'Axesso' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAxessoApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Amz",
					"value": "Amz",
					"description": "APIs for request on Amazon"
				}
			],
			"default": ""
		},
		...amzDescription
                ],
        };
}
