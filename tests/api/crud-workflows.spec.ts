/**
 * FakeStore API - End-to-End CRUD Workflows (Scenarios 32-34)
 *
 * Tags: @master @regression @e2e @api
 *
 * Each test chains create -> update -> delete using the id returned by create.
 * Note: FakeStore does not persist new records, so delete of a just-created
 * record returns 200 with an empty / null body.
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../fakestore/utils/dataGenerator';

dotenv.config();

test.describe('CRUD Workflow API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const CART_USER_ID = 3;

    // ---------------------------------------------------------
    // Product CRUD Workflow
    // ---------------------------------------------------------

    test('Product CRUD Workflow @master @regression @e2e @api', async ({ request }) => {
        let productId = 0;

        await test.step('1) Create product', async () => {
            const payload = RandomDataUtil.generateProductPayload();
            const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });

            expect(response.status(), 'Create product should return 201').toBe(201);

            const created = await response.json();
            expect(typeof created.id, 'A product id should be returned').toBe('number');
            productId = created.id;
        });

        await test.step('2) Update the same product', async () => {
            const payload = RandomDataUtil.generateUpdatedProductPayload();
            const response = await request.put(`${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(productId))}`, { data: payload });

            expect(response.status(), 'Update product should return 200').toBe(200);

            const updated = await response.json();
            expect(updated.id, 'Updated product id should match the created id').toBe(productId);
            expect(updated, 'Response should contain the updated values').toMatchObject(payload);
        });

        await test.step('3) Delete the same product', async () => {
            const response = await request.delete(`${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(productId))}`);

            expect(response.status(), 'Delete product should return 200').toBe(200);
        });
    });

    // ---------------------------------------------------------
    // User CRUD Workflow
    // ---------------------------------------------------------

    test('User CRUD Workflow @master @regression @e2e @api', async ({ request }) => {
        let userId = 0;

        await test.step('1) Create user', async () => {
            const payload = RandomDataUtil.generateUserPayload();
            const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });

            expect(response.status(), 'Create user should return 201').toBe(201);

            const created = await response.json();
            expect(typeof created.id, 'A user id should be returned').toBe('number');
            userId = created.id;
        });

        await test.step('2) Update the same user', async () => {
            const payload = RandomDataUtil.generateUserUpdatePayload();
            const response = await request.put(`${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(userId))}`, { data: payload });

            expect(response.status(), 'Update user should return 200').toBe(200);

            const updated = await response.json();
            expect(updated, 'Response should contain the updated user information').toMatchObject(payload);
        });

        await test.step('3) Delete the same user', async () => {
            const response = await request.delete(`${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(userId))}`);

            expect(response.status(), 'Delete user should return 200').toBe(200);
        });
    });

    // ---------------------------------------------------------
    // Cart CRUD Workflow
    // ---------------------------------------------------------

    test('Cart CRUD Workflow @master @regression @e2e @api', async ({ request }) => {
        let cartId = 0;
        let createdProducts: { productId: number; quantity: number }[] = [];

        await test.step('1) Create cart', async () => {
            const payload = RandomDataUtil.generateCartPayload(CART_USER_ID);
            const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });

            expect(response.status(), 'Create cart should return 201').toBe(201);

            const created = await response.json();
            expect(typeof created.id, 'A cart id should be returned').toBe('number');
            expect(created.userId, 'Returned user id should match').toBe(CART_USER_ID);
            expect(created.products, 'Returned products should match').toEqual(payload.products);

            cartId = created.id;
            createdProducts = created.products;
        });

        await test.step('2) Update the same cart quantity', async () => {
            const payload = RandomDataUtil.generateUpdatedCartPayload(CART_USER_ID);
            payload.products = [{
                productId: createdProducts[0].productId,
                quantity: createdProducts[0].quantity + 1,
            }];

            const response = await request.put(`${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(cartId))}`, { data: payload });

            expect(response.status(), 'Update cart should return 200').toBe(200);

            const updated = await response.json();
            expect(updated.id, 'Updated cart id should match the created id').toBe(cartId);
            expect(updated.products[0].quantity, 'Product quantity should be updated')
                .toBe(createdProducts[0].quantity + 1);
        });

        await test.step('3) Delete the same cart', async () => {
            const response = await request.delete(`${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(cartId))}`);

            expect(response.status(), 'Delete cart should return 200').toBe(200);
        });
    });
});
