import type { INodeProperties } from 'n8n-workflow';

export const amzDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					]
				}
			},
			"options": [
				{
					"name": "Request Buy Recommendation",
					"value": "Request Buy Recommendation",
					"action": "request buy recommendations to a given product",
					"description": "request buy recommendations to a given product",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/amz/amazon-lookup-buy-recommendations"
						}
					}
				},
				{
					"name": "Request Product",
					"value": "Request Product",
					"action": "lookup product information",
					"description": "lookup product information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/amz/amazon-lookup-product"
						}
					}
				},
				{
					"name": "Keyword Search",
					"value": "Keyword Search",
					"action": "fetch results auf a keyword search on Amazon",
					"description": "fetch results auf a keyword search on Amazon",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/amz/amazon-search-by-keyword"
						}
					}
				},
				{
					"name": "Sort Options",
					"value": "Sort Options",
					"action": "request available sort options to use in keyword search",
					"description": "request available sort options to use in keyword search",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/amz/sort-options"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /amz/amazon-lookup-buy-recommendations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Request Buy Recommendation"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The url of the requested product.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Request Buy Recommendation"
					]
				}
			}
		},
		{
			"displayName": "GET /amz/amazon-lookup-product",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Request Product"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The url of the requested product.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Request Product"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Size parameter if available.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Request Product"
					]
				}
			}
		},
		{
			"displayName": "GET /amz/amazon-search-by-keyword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Keyword Search"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "keyword to search",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keyword",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Keyword Search"
					]
				}
			}
		},
		{
			"displayName": "Domain Code",
			"name": "domainCode",
			"required": true,
			"description": "domain for the search",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Keyword Search"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "sort option",
			"default": "relevanceblender",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Keyword Search"
					]
				}
			}
		},
		{
			"displayName": "Number Of Products",
			"name": "numberOfProducts",
			"description": "number of the results (max 20)",
			"default": "20",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "numberOfProducts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Keyword Search"
					]
				}
			}
		},
		{
			"displayName": "GET /amz/sort-options",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Amz"
					],
					"operation": [
						"Sort Options"
					]
				}
			}
		},
];
