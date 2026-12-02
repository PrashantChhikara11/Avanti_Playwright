/**
 * FakeStore API - Carts (Scenarios 20-28)
 *
 * Tags: @master @sanity / @regression @api
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../fakestore/utils/dataGenerator';

dotenv.config();

test.describe('Carts API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const CART_ID = 1;
    const USER_ID = 2;
    const LIMIT = 3;
    const START_DATE = '2019-12-10';
    const END_DATE = '2020-10-10';

    // ---------------------------------------------------------
    // GET - Carts
    // ---------------------------------------------------------

    test('GET - All Carts @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status(), 'Get all carts should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Response should be an array').toBeTruthy();
        expect(carts.length, 'At least one cart should be returned').toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get cart by id should return 200').toBe(200);

        const cart = await response.json();

        expect(cart.id, 'Returned id should match the requested id').toBe(CART_ID);
    });

    test('GET - Carts by Date Range @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE)}`;
        const response = await request.get(url);

        expect(response.status(), 'Get carts by date range should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Response should be an array').toBeTruthy();
        expect(carts.length, 'Carts should exist in the date range').toBeGreaterThan(0);

        // Cart dates are ISO strings, e.g. "2020-03-02T00:00:00.000Z"
        carts.forEach((cart: any) => {
            const cartDate = cart.date.slice(0, 10);
            expect(cartDate >= START_DATE && cartDate <= END_DATE,
                `Cart ${cart.id} date ${cartDate} should be between ${START_DATE} and ${END_DATE}`).toBeTruthy();
        });
    });

    test('GET - User Cart @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_USER_CART.replace('{userId}', String(USER_ID))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get user cart should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Response should be an array').toBeTruthy();
        expect(carts.length, `User ${USER_ID} should have at least one cart`).toBeGreaterThan(0);
        carts.forEach((cart: any) => {
            expect(cart.userId, `Cart ${cart.id} should belong to user ${USER_ID}`).toBe(USER_ID);
        });
    });

    test('GET - Carts with Limit @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get carts with limit should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Response should be an array').toBeTruthy();
        expect(carts.length, `Exactly ${LIMIT} carts should be returned`).toBe(LIMIT);
    });

    test('GET - Carts Sorted Ascending and Descending @master @regression @api', async ({ request }) => {

        await test.step('Ascending', async () => {
            const response = await request.get(`${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'asc')}`);
            expect(response.status(), 'Ascending sort should return 200').toBe(200);

            const ids: number[] = (await response.json()).map((cart: any) => cart.id);
            expect(ids.length, 'Carts should be returned').toBeGreaterThan(0);
            expect(ids, 'Cart ids should be in ascending order').toEqual([...ids].sort((a, b) => a - b));
        });

        await test.step('Descending', async () => {
            const response = await request.get(`${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'desc')}`);
            expect(response.status(), 'Descending sort should return 200').toBe(200);

            const ids: number[] = (await response.json()).map((cart: any) => cart.id);
            expect(ids.length, 'Carts should be returned').toBeGreaterThan(0);
            expect(ids, 'Cart ids should be in descending order').toEqual([...ids].sort((a, b) => b - a));
        });
    });

    // ---------------------------------------------------------
    // POST - Create Cart
    // ---------------------------------------------------------

    test('POST - Create Cart @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateCartPayload(USER_ID);

        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });

        expect(response.status(), 'Create cart should return 201').toBe(201);

        const created = await response.json();

        expect(typeof created.id, 'A cart id should be returned').toBe('number');
        expect(created.userId, 'Returned user id should match').toBe(USER_ID);
        expect(created.products, 'Returned products should match').toEqual(payload.products);
    });

    // ---------------------------------------------------------
    // PUT - Update Cart
    // ---------------------------------------------------------

    test('PUT - Update Cart @master @regression @api', async ({ request }) => {

        const cartUrl = `${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(CART_ID))}`;

        // Read the current cart so the update changes a real quantity
        const currentResponse = await request.get(`${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`);
        expect(currentResponse.status(), 'Reading the current cart should return 200').toBe(200);
        const currentCart = await currentResponse.json();

        const payload = RandomDataUtil.generateUpdatedCartPayload(currentCart.userId);
        payload.products = [{
            productId: currentCart.products[0].productId,
            quantity: currentCart.products[0].quantity + 1,
        }];

        const response = await request.put(cartUrl, { data: payload });

        expect(response.status(), 'Update cart should return 200').toBe(200);

        const updated = await response.json();

        expect(updated.id, 'Returned id should match the requested id').toBe(CART_ID);
        expect(updated.products, 'Response should contain the updated products').toEqual(payload.products);
        expect(updated.products[0].quantity, 'Product quantity should have changed')
            .not.toBe(currentCart.products[0].quantity);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Cart
    // ---------------------------------------------------------

    test('DELETE - Delete Cart @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(CART_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Delete cart should return 200').toBe(200);

        // The API returns the deleted cart
        const deleted = await response.json();

        expect(deleted.id, 'Deleted cart id should match the requested id').toBe(CART_ID);
    });
});
