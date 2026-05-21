import SwaggerParser from '@apidevtools/swagger-parser';
import { OpenAPI, OpenAPIV3, OpenAPIV2 } from 'openapi-types';
import { ApiEndpoint, ApiParameter, PortalConfig, SdkExample } from '@/lib/types';
import { generatePortalConfig } from '@/lib/ai/generate-portal';

function isV3(api: OpenAPI.Document): api is OpenAPIV3.Document {
  return 'openapi' in api && api.openapi.startsWith('3');
}

function getExampleFromSchema(schema: unknown): string {
  if (!schema || typeof schema !== 'object') return '"example"';
  const s = schema as Record<string, unknown>;
  if (s.example !== undefined) return JSON.stringify(s.example);
  if (s.type === 'string') return '"example_string"';
  if (s.type === 'number' || s.type === 'integer') return '0';
  if (s.type === 'boolean') return 'true';
  if (s.type === 'array') return '[]';
  if (s.type === 'object' || s.properties) {
    const props = s.properties as Record<string, unknown> | undefined;
    if (props) {
      const obj: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(props)) {
        obj[k] = JSON.parse(getExampleFromSchema(v));
      }
      return JSON.stringify(obj, null, 2);
    }
  }
  return '{}';
}

function extractV3Endpoints(api: OpenAPIV3.Document): ApiEndpoint[] {
  const endpoints: ApiEndpoint[] = [];
  const paths = api.paths || {};

  for (const [path, pathItem] of Object.entries(paths)) {
    if (!pathItem) continue;
    const methods = ['get', 'post', 'put', 'delete', 'patch'] as const;

    for (const method of methods) {
      const op = pathItem[method] as OpenAPIV3.OperationObject | undefined;
      if (!op) continue;

      const parameters: ApiParameter[] = (op.parameters || []).map((p) => {
        const param = p as OpenAPIV3.ParameterObject;
        const schema = param.schema as OpenAPIV3.SchemaObject | undefined;
        return {
          name: param.name,
          in: param.in as ApiParameter['in'],
          type: schema?.type || 'string',
          required: param.required || false,
          description: param.description || '',
          example: schema?.example ? String(schema.example) : undefined,
        };
      });

      let requestBodyExample: string | undefined;
      if (op.requestBody) {
        const rb = op.requestBody as OpenAPIV3.RequestBodyObject;
        const jsonContent = rb.content?.['application/json'];
        if (jsonContent?.schema) {
          requestBodyExample = getExampleFromSchema(jsonContent.schema);
        }
      }

      const responseExample = JSON.stringify(
        { success: true, data: { id: '123', message: 'Request processed successfully' } },
        null,
        2
      );

      endpoints.push({
        id: `${method}-${path.replace(/\//g, '-').replace(/[{}]/g, '')}`,
        method: method.toUpperCase() as ApiEndpoint['method'],
        path,
        summary: op.summary || `${method.toUpperCase()} ${path}`,
        description: op.description || op.summary || '',
        parameters,
        requestBodyExample,
        responseExample,
        statusCodes: [
          { code: 200, description: 'Success' },
          { code: 400, description: 'Bad Request' },
          { code: 401, description: 'Unauthorized' },
          { code: 500, description: 'Internal Server Error' },
        ],
        tags: op.tags || [],
      });
    }
  }

  return endpoints.slice(0, 8);
}

export async function parseOpenApiToPortalConfig(specText: string): Promise<PortalConfig> {
  let api: OpenAPI.Document;

  try {
    api = await SwaggerParser.dereference(
      JSON.parse(specText) as OpenAPI.Document
    );
  } catch {
    try {
      const yaml = await import('js-yaml');
      const parsed = yaml.load(specText) as OpenAPI.Document;
      api = await SwaggerParser.dereference(parsed);
    } catch (e) {
      throw new Error(`Failed to parse OpenAPI spec: ${e}`);
    }
  }

  const v3 = isV3(api);
  const info = api.info;
  const baseUrl = v3
    ? (api as OpenAPIV3.Document).servers?.[0]?.url || 'https://api.example.com/v1'
    : `https://${(api as OpenAPIV2.Document).host || 'api.example.com'}${(api as OpenAPIV2.Document).basePath || '/v1'}`;

  const endpoints = v3 ? extractV3Endpoints(api as OpenAPIV3.Document) : [];

  // Use AI to enrich the portal config with good descriptions and SDK examples
  const enrichmentPrompt = `API name: ${info.title}. Version: ${info.version}. Description: ${info.description || ''}. Endpoints: ${endpoints.map((e) => `${e.method} ${e.path} - ${e.summary}`).join(', ')}`;

  const aiConfig = await generatePortalConfig(enrichmentPrompt);

  // Merge: use parsed endpoints but AI-generated examples, auth guide, changelog, theme
  return {
    ...aiConfig,
    name: info.title || aiConfig.name,
    overview: {
      ...aiConfig.overview,
      baseUrl,
      version: info.version || aiConfig.overview.version,
      description: info.description || aiConfig.overview.description,
    },
    endpoints: endpoints.length > 0 ? endpoints : aiConfig.endpoints,
  };
}
