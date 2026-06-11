import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Delete",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Delete",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Delete",
					"description": "Unregister an apiKey from using for predict method.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Operations Get",
					"value": "Recommendationengine Projects Locations Catalogs Operations Get",
					"action": "Recommendationengine Projects Locations Catalogs Operations Get",
					"description": "Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Catalog Items Patch",
					"value": "Recommendationengine Projects Locations Catalogs Catalog Items Patch",
					"action": "Recommendationengine Projects Locations Catalogs Catalog Items Patch",
					"description": "Updates a catalog item. Partial updating is supported. Non-existing items will be created.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Operations List",
					"value": "Recommendationengine Projects Locations Catalogs Operations List",
					"action": "Recommendationengine Projects Locations Catalogs Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores Placements Predict",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores Placements Predict",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores Placements Predict",
					"description": "Makes a recommendation prediction. If using API Key based authentication, the API Key must be registered using the PredictionApiKeyRegistry service. [Learn more](https://cloud.google.com/recommendations-ai/docs/setting-up#register-key).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:predict"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Catalog Items List",
					"value": "Recommendationengine Projects Locations Catalogs Catalog Items List",
					"action": "Recommendationengine Projects Locations Catalogs Catalog Items List",
					"description": "Gets a list of catalog items.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/catalogItems"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Catalog Items Create",
					"value": "Recommendationengine Projects Locations Catalogs Catalog Items Create",
					"action": "Recommendationengine Projects Locations Catalogs Catalog Items Create",
					"description": "Creates a catalog item.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/catalogItems"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Catalog Items Import",
					"value": "Recommendationengine Projects Locations Catalogs Catalog Items Import",
					"action": "Recommendationengine Projects Locations Catalogs Catalog Items Import",
					"description": "Bulk import of multiple catalog items. Request processing may be synchronous. No partial updating supported. Non-existing items will be created. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully updated.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/catalogItems:import"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs List",
					"value": "Recommendationengine Projects Locations Catalogs List",
					"action": "Recommendationengine Projects Locations Catalogs List",
					"description": "Lists all the catalog configurations associated with the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/catalogs"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List",
					"description": "List the registered apiKeys for use with predict method.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/predictionApiKeyRegistrations"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create",
					"description": "Register an API key for use with predict method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/predictionApiKeyRegistrations"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events List",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events List",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events List",
					"description": "Gets a list of user events within a time range, with potential filtering. The method does not list unjoined user events. Unjoined user event definition: when a user event is ingested from Recommendations AI User Event APIs, the catalog item included in the user event is connected with the current catalog. If a catalog item of the ingested event is not in the current catalog, it could lead to degraded model quality. This is called an unjoined event.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events Collect",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events Collect",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events Collect",
					"description": "Writes a single user event from the browser. This uses a GET request to due to browser restriction of POST-ing to a 3rd party domain. This method is used only by the Recommendations AI JavaScript pixel. Users should not call this method directly.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents:collect"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events Import",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events Import",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events Import",
					"description": "Bulk import of User events. Request processing might be synchronous. Events that already exist are skipped. Use this method for backfilling historical user events. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully inserted. Operation.metadata is of type ImportMetadata.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents:import"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events Purge",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events Purge",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events Purge",
					"description": "Deletes permanently all user events specified by the filter provided. Depending on the number of events specified by the filter, this operation could take hours or days to complete. To test a filter, use the list command first.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents:purge"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin",
					"description": "Triggers a user event rejoin operation with latest catalog data. Events will not be annotated with detailed catalog information if catalog item is missing at the time the user event is ingested, and these events are stored as unjoined events with a limited usage on training and serving. This API can be used to trigger a 'join' operation on specified events with latest version of catalog items. It can also be used to correct events joined with wrong catalog items.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents:rejoin"
						}
					}
				},
				{
					"name": "Recommendationengine Projects Locations Catalogs Event Stores User Events Write",
					"value": "Recommendationengine Projects Locations Catalogs Event Stores User Events Write",
					"action": "Recommendationengine Projects Locations Catalogs Event Stores User Events Write",
					"description": "Writes a single user event.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/userEvents:write"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The API key to unregister including full resource path. `projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store/predictionApiKeyRegistrations/`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Full resource name of catalog item, such as `projects/*/locations/global/catalogs/default_catalog/catalogItems/some_catalog_item_id`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Optional. Indicates which fields in the provided 'item' to update. If not set, will by default update all fields.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Category Hierarchies",
			"name": "categoryHierarchies",
			"type": "json",
			"default": "[\n  {\n    \"categories\": [\n      null\n    ]\n  }\n]",
			"description": "Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both [\"Shoes & Accessories\" -> \"Shoes\"] and [\"Sports & Fitness\" -> \"Athletic Clothing\" -> \"Shoes\"], it could be represented as: \"categoryHierarchies\": [ { \"categories\": [\"Shoes & Accessories\", \"Shoes\"]}, { \"categories\": [\"Sports & Fitness\", \"Athletic Clothing\", \"Shoes\"] } ]",
			"routing": {
				"send": {
					"property": "categoryHierarchies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Item Attributes",
			"name": "itemAttributes",
			"type": "json",
			"default": "{}",
			"description": "FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.",
			"routing": {
				"send": {
					"property": "itemAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Item Group ID",
			"name": "itemGroupId",
			"type": "string",
			"default": "",
			"description": "Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).",
			"routing": {
				"send": {
					"property": "itemGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Product Metadata",
			"name": "productMetadata",
			"type": "json",
			"default": "{\n  \"exactPrice\": {},\n  \"images\": [\n    {}\n  ],\n  \"priceRange\": {}\n}",
			"description": "ProductCatalogItem captures item metadata specific to retail products.",
			"routing": {
				"send": {
					"property": "productMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:predict",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "dryRun",
			"type": "boolean",
			"default": true,
			"description": "Optional. Use dryRun mode for this prediction query. If set to true, a fake model will be used that returns arbitrary catalog items. Note that the dryRun mode should only be used for testing the API, or if the model is not ready.",
			"routing": {
				"send": {
					"property": "dryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"description": "Optional. Filter for restricting prediction results. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to items that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-\"tagA\"` is also supported and is equivalent to `NOT \"tagA\"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1 KiB. * filterOutOfStockItems. Restricts predictions to items that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=(\"Red\" OR \"Blue\") tag=\"New-Arrival\" tag=(NOT \"promotional\") * filterOutOfStockItems tag=(-\"promotional\") * filterOutOfStockItems If your filter blocks all prediction results, nothing will be returned. If you want generic (unfiltered) popular items to be returned instead, set `strictFiltering` to false in `PredictRequest.params`.",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Optional. The labels for the predict request. * Label keys can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * Non-zero label values can contain lowercase letters, digits and hyphens, must start with a letter, and must end with a letter or digit. * No more than 64 labels can be associated with a given request. See https://goo.gl/xmQnxf for more information on and examples of labels.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"type": "number",
			"default": 0,
			"description": "Optional. Maximum number of results to return per page. Set this property to the number of prediction results required. If zero, the service will choose a reasonable default.",
			"routing": {
				"send": {
					"property": "pageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "Optional. The previous PredictResponse.next_page_token.",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Optional. Additional domain specific parameters for the predictions. Allowed values: * `returnCatalogItem`: Boolean. If set to true, the associated catalogItem object will be returned in the `PredictResponse.PredictionResult.itemMetadata` object in the method response. * `returnItemScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned item will be set in the `metadata` field in the prediction response. The given 'score' indicates the probability of an item being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular items instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request level control and adjust prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request level control and adjust prediction results based on product category.",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "User Event",
			"name": "userEvent",
			"type": "json",
			"default": "{\n  \"eventDetail\": {\n    \"eventAttributes\": {},\n    \"experimentIds\": [\n      null\n    ]\n  },\n  \"productEventDetail\": {\n    \"pageCategories\": [\n      {\n        \"categories\": [\n          null\n        ]\n      }\n    ],\n    \"productDetails\": [\n      {\n        \"itemAttributes\": {}\n      }\n    ],\n    \"purchaseTransaction\": {}\n  },\n  \"userInfo\": {}\n}",
			"description": "UserEvent captures all metadata information recommendation engine needs to know about how end users interact with customers' website.",
			"routing": {
				"send": {
					"property": "userEvent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Placements Predict"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/catalogItems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent catalog resource name, such as `projects/*/locations/global/catalogs/default_catalog`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. Use of this field is not supported by version v1beta1.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. Maximum number of results to return per page. If zero, the service will choose a reasonable default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. The previous ListCatalogItemsResponse.next_page_token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/catalogItems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent catalog resource name, such as `projects/*/locations/global/catalogs/default_catalog`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Category Hierarchies",
			"name": "categoryHierarchies",
			"type": "json",
			"default": "[\n  {\n    \"categories\": [\n      null\n    ]\n  }\n]",
			"description": "Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both [\"Shoes & Accessories\" -> \"Shoes\"] and [\"Sports & Fitness\" -> \"Athletic Clothing\" -> \"Shoes\"], it could be represented as: \"categoryHierarchies\": [ { \"categories\": [\"Shoes & Accessories\", \"Shoes\"]}, { \"categories\": [\"Sports & Fitness\", \"Athletic Clothing\", \"Shoes\"] } ]",
			"routing": {
				"send": {
					"property": "categoryHierarchies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Item Attributes",
			"name": "itemAttributes",
			"type": "json",
			"default": "{}",
			"description": "FeatureMap represents extra features that customers want to include in the recommendation model for catalogs/user events as categorical/numerical features.",
			"routing": {
				"send": {
					"property": "itemAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Item Group ID",
			"name": "itemGroupId",
			"type": "string",
			"default": "",
			"description": "Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](/recommendations-ai/docs/catalog#item-group-id).",
			"routing": {
				"send": {
					"property": "itemGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Product Metadata",
			"name": "productMetadata",
			"type": "json",
			"default": "{\n  \"exactPrice\": {},\n  \"images\": [\n    {}\n  ],\n  \"priceRange\": {}\n}",
			"description": "ProductCatalogItem captures item metadata specific to retail products.",
			"routing": {
				"send": {
					"property": "productMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/catalogItems:import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. `projects/1234/locations/global/catalogs/default_catalog` If no updateMask is specified, requires catalogItems.create permission. If updateMask is specified, requires catalogItems.update permission.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "Errors Config",
			"name": "errorsConfig",
			"type": "json",
			"default": "{}",
			"description": "Configuration of destination for Import related errors.",
			"routing": {
				"send": {
					"property": "errorsConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "Input Config",
			"name": "inputConfig",
			"type": "json",
			"default": "{\n  \"bigQuerySource\": {},\n  \"catalogInlineSource\": {\n    \"catalogItems\": [\n      {\n        \"categoryHierarchies\": [\n          {\n            \"categories\": [\n              null\n            ]\n          }\n        ],\n        \"itemAttributes\": {},\n        \"productMetadata\": {\n          \"exactPrice\": {},\n          \"images\": [\n            {}\n          ],\n          \"priceRange\": {}\n        },\n        \"tags\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"gcsSource\": {\n    \"inputUris\": [\n      null\n    ]\n  },\n  \"userEventInlineSource\": {\n    \"userEvents\": [\n      {\n        \"eventDetail\": {\n          \"eventAttributes\": {},\n          \"experimentIds\": [\n            null\n          ]\n        },\n        \"productEventDetail\": {\n          \"pageCategories\": [\n            {}\n          ],\n          \"productDetails\": [\n            {\n              \"itemAttributes\": {}\n            }\n          ],\n          \"purchaseTransaction\": {}\n        },\n        \"userInfo\": {}\n      }\n    ]\n  }\n}",
			"description": "The input config source.",
			"routing": {
				"send": {
					"property": "inputConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency and used for request deduplication. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response.",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "Optional. Indicates which fields in the provided imported 'items' to update. If not set, will by default update all fields.",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Catalog Items Import"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/catalogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The account resource name with an associated location.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. Maximum number of results to return. If unspecified, defaults to 50. Max allowed value is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. A page token, received from a previous `ListCatalogs` call. Provide this to retrieve the subsequent page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/predictionApiKeyRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent placement resource name such as `projects/1234/locations/global/catalogs/default_catalog/eventStores/default_event_store`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. Maximum number of results to return per page. If unset, the service will choose a reasonable default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. The previous `ListPredictionApiKeyRegistration.nextPageToken`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/predictionApiKeyRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent resource path. `projects/*/locations/global/catalogs/default_catalog/eventStores/default_event_store`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create"
					]
				}
			}
		},
		{
			"displayName": "Prediction API Key Registration",
			"name": "predictionApiKeyRegistration",
			"type": "json",
			"default": "{}",
			"description": "Registered Api Key.",
			"routing": {
				"send": {
					"property": "predictionApiKeyRegistration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores Prediction API Key Registrations Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/userEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent eventStore resource name, such as `projects/*/locations/*/catalogs/default_catalog/eventStores/default_event_store`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. Filtering expression to specify restrictions over returned events. This is a sequence of terms, where each term applies some kind of a restriction to the returned user events. Use this expression to restrict results to a specific time range, or filter events by eventType. eg: eventTime > \"2012-04-23T18:25:43.511Z\" eventsMissingCatalogItems eventTime<\"2012-04-23T18:25:43.511Z\" eventType=search We expect only 3 types of fields: * eventTime: this can be specified a maximum of 2 times, once with a less than operator and once with a greater than operator. The eventTime restrict should result in one contiguous valid eventTime range. * eventType: only 1 eventType restriction can be specified. * eventsMissingCatalogItems: specififying this will restrict results to events for which catalog items were not found in the catalog. The default behavior is to return only those events for which catalog items were found. Some examples of valid filters expressions: * Example 1: eventTime > \"2012-04-23T18:25:43.511Z\" eventTime < \"2012-04-23T18:30:43.511Z\" * Example 2: eventTime > \"2012-04-23T18:25:43.511Z\" eventType = detail-page-view * Example 3: eventsMissingCatalogItems eventType = search eventTime < \"2018-04-23T18:30:43.511Z\" * Example 4: eventTime > \"2012-04-23T18:25:43.511Z\" * Example 5: eventType = search * Example 6: eventsMissingCatalogItems",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. Maximum number of results to return per page. If zero, the service will choose a reasonable default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. The previous ListUserEventsResponse.next_page_token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/userEvents:collect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Collect"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent eventStore name, such as `projects/1234/locations/global/catalogs/default_catalog/eventStores/default_event_store`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Collect"
					]
				}
			}
		},
		{
			"displayName": "Ets",
			"name": "ets",
			"description": "Optional. The event timestamp in milliseconds. This prevents browser caching of otherwise identical get requests. The name is abbreviated to reduce the payload bytes.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Collect"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"description": "Optional. The url including cgi-parameters but excluding the hash fragment. The URL must be truncated to 1.5K bytes to conservatively be under the 2K bytes. This is often more useful than the referer url, because many browsers only send the domain for 3rd party requests.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "uri",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Collect"
					]
				}
			}
		},
		{
			"displayName": "User Event",
			"name": "userEvent",
			"description": "Required. URL encoded UserEvent proto.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userEvent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Collect"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/userEvents:import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Import"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. `projects/1234/locations/global/catalogs/default_catalog/eventStores/default_event_store`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Import"
					]
				}
			}
		},
		{
			"displayName": "Errors Config",
			"name": "errorsConfig",
			"type": "json",
			"default": "{}",
			"description": "Configuration of destination for Import related errors.",
			"routing": {
				"send": {
					"property": "errorsConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Import"
					]
				}
			}
		},
		{
			"displayName": "Input Config",
			"name": "inputConfig",
			"type": "json",
			"default": "{\n  \"bigQuerySource\": {},\n  \"catalogInlineSource\": {\n    \"catalogItems\": [\n      {\n        \"categoryHierarchies\": [\n          {\n            \"categories\": [\n              null\n            ]\n          }\n        ],\n        \"itemAttributes\": {},\n        \"productMetadata\": {\n          \"exactPrice\": {},\n          \"images\": [\n            {}\n          ],\n          \"priceRange\": {}\n        },\n        \"tags\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"gcsSource\": {\n    \"inputUris\": [\n      null\n    ]\n  },\n  \"userEventInlineSource\": {\n    \"userEvents\": [\n      {\n        \"eventDetail\": {\n          \"eventAttributes\": {},\n          \"experimentIds\": [\n            null\n          ]\n        },\n        \"productEventDetail\": {\n          \"pageCategories\": [\n            {}\n          ],\n          \"productDetails\": [\n            {\n              \"itemAttributes\": {}\n            }\n          ],\n          \"purchaseTransaction\": {}\n        },\n        \"userInfo\": {}\n      }\n    ]\n  }\n}",
			"description": "The input config source.",
			"routing": {
				"send": {
					"property": "inputConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Import"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Optional. Unique identifier provided by client, within the ancestor dataset scope. Ensures idempotency for expensive long running operations. Server-generated if unspecified. Up to 128 characters long. This is returned as google.longrunning.Operation.name in the response. Note that this field must not be set if the desired input config is catalog_inline_source.",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/userEvents:purge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Purge"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the event_store under which the events are created. The format is `projects/${projectId}/locations/global/catalogs/${catalogId}/eventStores/${eventStoreId}`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Purge"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"type": "string",
			"default": "",
			"description": "Required. The filter string to specify the events to be deleted. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: UserEvent.eventType field of type string. * `eventTime`: in ISO 8601 \"zulu\" format. * `visitorId`: field of type string. Specifying this will delete all events associated with a visitor. * `userId`: field of type string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > \"2012-04-23T18:25:43.511Z\" eventTime < \"2012-04-23T18:30:43.511Z\"` * Deleting specific eventType in time range: `eventTime > \"2012-04-23T18:25:43.511Z\" eventType = \"detail-page-view\"` * Deleting all events for a specific visitor: `visitorId = \"visitor1024\"` The filtering fields are assumed to have an implicit AND.",
			"routing": {
				"send": {
					"property": "filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Purge"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"type": "boolean",
			"default": true,
			"description": "Optional. The default value is false. Override this flag to true to actually perform the purge. If the field is not set to true, a sampling of events to be deleted will be returned.",
			"routing": {
				"send": {
					"property": "force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Purge"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/userEvents:rejoin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. Full resource name of user event, such as `projects/*/locations/*/catalogs/default_catalog/eventStores/default_event_store`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin"
					]
				}
			}
		},
		{
			"displayName": "User Event Rejoin Scope",
			"name": "userEventRejoinScope",
			"type": "options",
			"default": "USER_EVENT_REJOIN_SCOPE_UNSPECIFIED",
			"description": "Required. The type of the catalog rejoin to define the scope and range of the user events to be rejoined with catalog items.",
			"options": [
				{
					"name": "USER EVENT REJOIN SCOPE UNSPECIFIED",
					"value": "USER_EVENT_REJOIN_SCOPE_UNSPECIFIED"
				},
				{
					"name": "JOINED EVENTS",
					"value": "JOINED_EVENTS"
				},
				{
					"name": "UNJOINED EVENTS",
					"value": "UNJOINED_EVENTS"
				}
			],
			"routing": {
				"send": {
					"property": "userEventRejoinScope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Rejoin"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/userEvents:write",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent eventStore resource name, such as \"projects/1234/locations/global/catalogs/default_catalog/eventStores/default_event_store\".",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Event Detail",
			"name": "eventDetail",
			"type": "json",
			"default": "{\n  \"eventAttributes\": {},\n  \"experimentIds\": [\n    null\n  ]\n}",
			"description": "User event details shared by all recommendation types.",
			"routing": {
				"send": {
					"property": "eventDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Event Source",
			"name": "eventSource",
			"type": "options",
			"default": "EVENT_SOURCE_UNSPECIFIED",
			"description": "Optional. This field should *not* be set when using JavaScript pixel or the Recommendations AI Tag. Defaults to `EVENT_SOURCE_UNSPECIFIED`.",
			"options": [
				{
					"name": "EVENT SOURCE UNSPECIFIED",
					"value": "EVENT_SOURCE_UNSPECIFIED"
				},
				{
					"name": "AUTOML",
					"value": "AUTOML"
				},
				{
					"name": "ECOMMERCE",
					"value": "ECOMMERCE"
				},
				{
					"name": "BATCH UPLOAD",
					"value": "BATCH_UPLOAD"
				}
			],
			"routing": {
				"send": {
					"property": "eventSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Event Time",
			"name": "eventTime",
			"type": "string",
			"default": "",
			"description": "Optional. Only required for ImportUserEvents method. Timestamp of user event created.",
			"routing": {
				"send": {
					"property": "eventTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Event Type",
			"name": "eventType",
			"type": "string",
			"default": "",
			"description": "Required. User event type. Allowed values are: * `add-to-cart` Products being added to cart. * `add-to-list` Items being added to a list (shopping list, favorites etc). * `category-page-view` Special pages such as sale or promotion pages viewed. * `checkout-start` User starting a checkout process. * `detail-page-view` Products detail page viewed. * `home-page-view` Homepage viewed. * `page-visit` Generic page visits not included in the event types above. * `purchase-complete` User finishing a purchase. * `refund` Purchased items being refunded or returned. * `remove-from-cart` Products being removed from cart. * `remove-from-list` Items being removed from a list. * `search` Product search. * `shopping-cart-page-view` User viewing a shopping cart. * `impression` List of items displayed. Used by Google Tag Manager.",
			"routing": {
				"send": {
					"property": "eventType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "Product Event Detail",
			"name": "productEventDetail",
			"type": "json",
			"default": "{\n  \"pageCategories\": [\n    {\n      \"categories\": [\n        null\n      ]\n    }\n  ],\n  \"productDetails\": [\n    {\n      \"itemAttributes\": {}\n    }\n  ],\n  \"purchaseTransaction\": {}\n}",
			"description": "ProductEventDetail captures user event information specific to retail products.",
			"routing": {
				"send": {
					"property": "productEventDetail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
		{
			"displayName": "User Info",
			"name": "userInfo",
			"type": "json",
			"default": "{}",
			"description": "Information of end users.",
			"routing": {
				"send": {
					"property": "userInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Recommendationengine Projects Locations Catalogs Event Stores User Events Write"
					]
				}
			}
		},
];
