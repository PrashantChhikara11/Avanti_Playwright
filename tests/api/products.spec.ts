/**
 * FakeStore API - Products (Scenarios 3-12)
 *
 * Tags: @master @sanity / @regression @api
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../fakestore/utils/dataGenerator';

dotenv.config();

test.describe('Products API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = 1;
    const LIMIT = 5;
    const CATEGORY = 'electronics';

    // ---------------------------------------------------------
    // GET - All Products
    // ---------------------------------------------------------

    test('GET - All Products @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'Get all products should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Response should be an array').toBeTruthy();
        expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);

        products.forEach((product: any) => {
            expect(typeof product.id, `Product id should be a number`).toBe('number');
            expect(typeof product.title, `Product ${product.id} title should be a string`).toBe('string');
            expect(typeof product.price, `Product ${product.id} price should be a number`).toBe('number');
            expect(typeof product.category, `Product ${product.id} category should be a string`).toBe('string');
            expect(product.image, `Product ${product.id} image should be a URL`).toMatch(/^https?:\/\//);
        });
    });

    // ---------------------------------------------------------
    // GET - Product by ID
    // ---------------------------------------------------------

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get product by id should return 200').toBe(200);

        const product = await response.json();

        expect(product.id, 'Returned id should match the requested id').toBe(PRODUCT_ID);
        expect(product.title, 'Product title should not be empty').toBeTruthy();
        expect(product.price, 'Product price should be positive').toBeGreaterThan(0);
        expect(product.category, 'Product category should not be empty').toBeTruthy();
        expect(product.image, 'Product image should be a URL').toMatch(/^https?:\/\//);
    });

    // ---------------------------------------------------------
    // GET - Products with Limit
    // ---------------------------------------------------------

    test('GET - Products with Limit @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get products with limit should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Response should be an array').toBeTruthy();
        expect(products.length, `Exactly ${LIMIT} products should be returned`).toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Products Sorted
    // ---------------------------------------------------------

    test('GET - Products Sorted Ascending @master @regression @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc')}`);

        expect(response.status(), 'Sorted products should return 200').toBe(200);

        const ids: number[] = (await response.json()).map((product: any) => product.id);
        const expectedIds = [...ids].sort((a, b) => a - b);

        expect(ids.length, 'Products should be returned').toBeGreaterThan(0);
        expect(ids, 'Product ids should be in ascending order').toEqual(expectedIds);
    });

    test('GET - Products Sorted Descending @master @regression @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc')}`);

        expect(response.status(), 'Sorted products should return 200').toBe(200);

        const ids: number[] = (await response.json()).map((product: any) => product.id);
        const expectedIds = [...ids].sort((a, b) => b - a);

        expect(ids.length, 'Products should be returned').toBeGreaterThan(0);
        expect(ids, 'Product ids should be in descending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // GET - Categories
    // ---------------------------------------------------------

    test('GET - All Product Categories @master @regression @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'Get categories should return 200').toBe(200);

        const categories = await response.json();

        expect(Array.isArray(categories), 'Response should be an array').toBeTruthy();
        expect(categories.length, 'Category list should not be empty').toBeGreaterThan(0);
        categories.forEach((category: any) => {
            expect(typeof category, 'Each category should be a string').toBe('string');
        });
    });

    test('GET - Products by Category @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY)}`;
        const response = await request.get(url);

        expect(response.status(), 'Get products by category should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Response should be an array').toBeTruthy();
        expect(products.length, `Products should exist for "${CATEGORY}"`).toBeGreaterThan(0);
        products.forEach((product: any) => {
            expect(product.category, `Product ${product.id} should belong to "${CATEGORY}"`).toBe(CATEGORY);
        });
    });

    // ---------------------------------------------------------
    // POST - Create Product
    // ---------------------------------------------------------

    test('POST - Create Product @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateProductPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });

        expect(response.status(), 'Create product should return 201').toBe(201);

        const created = await response.json();

        expect(typeof created.id, 'A product id should be returned').toBe('number');
        expect(created, 'Response should contain the submitted product').toMatchObject(payload);
    });

    // ---------------------------------------------------------
    // PUT - Update Product
    // ---------------------------------------------------------

    test('PUT - Update Product @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const url = `${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.put(url, { data: payload });

        expect(response.status(), 'Update product should return 200').toBe(200);

        const updated = await response.json();

        expect(updated.id, 'Returned id should match the requested id').toBe(PRODUCT_ID);
        expect(updated, 'Response should contain the updated values').toMatchObject(payload);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Product
    // ---------------------------------------------------------

    test('DELETE - Delete Product @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Delete product should return 200').toBe(200);

        // The API returns the deleted product
        const deleted = await response.json();

        expect(deleted.id, 'Deleted product id should match the requested id').toBe(PRODUCT_ID);
    });
});
