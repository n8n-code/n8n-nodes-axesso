import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AxessoApi implements ICredentialType {
        name = 'N8nDevAxessoApi';

        displayName = 'Axesso API';

        icon: Icon = { light: 'file:../nodes/Axesso/axesso.svg', dark: 'file:../nodes/Axesso/axesso.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://api.axesso.de',
                        required: true,
                        placeholder: 'http://api.axesso.de',
                        description: 'The base URL of your Axesso API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
