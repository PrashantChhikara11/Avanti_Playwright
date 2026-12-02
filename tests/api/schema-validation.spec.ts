/**
 * FakeStore API - JSON Schema Validation (Scenarios 29-31)
 *
 * Tags: @master @regression @api
 *
 * Schemas: api/schemas/*_api_schema.json, validated with AJV
 */

import path from 'path';
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../fakestore/utils/DataReader';

dotenv.config();

test.describe('Schema Validation API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const SCHEMA_DIR = path.join(__dirname, '../../api/schemas');
    const ajv = new Ajv({ allErrors: true });

    const RESOURCES = [
        { name: 'Product', route: Routes.GET_PRODUCT_BY_ID, id: 1, schemaFile: 'product_api_schema.json' },
        { name: 'User', route: Routes.GET_USER_BY_ID, id: 1, schemaFile: 'user_api_schema.json' },
        { name: 'Cart', route: Routes.GET_CART_BY_ID, id: 1, schemaFile: 'cart_api_schema.json' },
    ];

    for (const resource of RESOURCES) {

        test(`GET - ${resource.name} Response Schema @master @regression @api`, async ({ request }) => {

            const response = await request.get(`${BASE_URL}${resource.route.replace('{id}', String(resource.id))}`);

            expect(response.status(), `Get ${resource.name} should return 200`).toBe(200);

            const responseBody = await response.json();
            const schema = DataProvider.readJson(path.join(SCHEMA_DIR, resource.schemaFile));

            const validate = ajv.compile(schema);
            const isValid = validate(responseBody);

            if (!isValid) {
                console.log(`${resource.name} schema errors:`, ajv.errorsText(validate.errors));
            }

            expect(isValid, `${resource.name} response should match ${resource.schemaFile}: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
        });
    }
});
