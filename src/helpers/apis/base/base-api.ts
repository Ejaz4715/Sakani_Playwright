import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseApi {
  constructor(
    protected request: APIRequestContext,
    protected baseUrl = 'https://stg-sakani.housingapps.sa'
  ) {}

  getHeaders(extraHeaders: Record<string, string> = {}): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...extraHeaders,
    };
  }

  async get(endpoint: string, params?: Record<string, string | number>, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}${endpoint}`, {
      params,
      headers: this.getHeaders(extraHeaders),
    });
  }

  async post(endpoint: string, body?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}${endpoint}`, {
      data: body,
      headers: this.getHeaders(extraHeaders),
    });
  }

  async put(endpoint: string, body?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}${endpoint}`, {
      data: body,
      headers: this.getHeaders(extraHeaders),
    });
  }

  async patch(endpoint: string, body?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    return this.request.patch(`${this.baseUrl}${endpoint}`, {
      data: body,
      headers: this.getHeaders(extraHeaders),
    });
  }

  async delete(endpoint: string, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(extraHeaders),
    });
  }
}
