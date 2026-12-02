/**
 * FakeStore API - Users (Scenarios 13-19)
 *
 * Tags: @master @sanity / @regression @api
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../fakestore/utils/dataGenerator';

dotenv.config();

test.describe('Users API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const USER_ID = 1;
    const LIMIT = 3;

    // ---------------------------------------------------------
    // GET - Users
    // ---------------------------------------------------------

    test('GET - All Users @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status(), 'Get all users should return 200').toBe(200);

        const users = await response.json();

        expect(Array.isArray(users), 'Response should be an array').toBeTruthy();
        expect(users.length, 'At least one user should be returned').toBeGreaterThan(0);
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get user by id should return 200').toBe(200);

        const user = await response.json();

        expect(user.id, 'Returned id should match the requested id').toBe(USER_ID);
    });

    test('GET - Users with Limit @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT))}`;
        const response = await request.get(url);

        expect(response.status(), 'Get users with limit should return 200').toBe(200);

        const users = await response.json();

        expect(Array.isArray(users), 'Response should be an array').toBeTruthy();
        expect(users.length, `Exactly ${LIMIT} users should be returned`).toBe(LIMIT);
    });

    test('GET - Users Sorted Ascending and Descending @master @regression @api', async ({ request }) => {

        await test.step('Ascending', async () => {
            const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'asc')}`);
            expect(response.status(), 'Ascending sort should return 200').toBe(200);

            const ids: number[] = (await response.json()).map((user: any) => user.id);
            expect(ids.length, 'Users should be returned').toBeGreaterThan(0);
            expect(ids, 'User ids should be in ascending order').toEqual([...ids].sort((a, b) => a - b));
        });

        await test.step('Descending', async () => {
            const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'desc')}`);
            expect(response.status(), 'Descending sort should return 200').toBe(200);

            const ids: number[] = (await response.json()).map((user: any) => user.id);
            expect(ids.length, 'Users should be returned').toBeGreaterThan(0);
            expect(ids, 'User ids should be in descending order').toEqual([...ids].sort((a, b) => b - a));
        });
    });

    // ---------------------------------------------------------
    // POST - Create User
    // ---------------------------------------------------------

    test('POST - Create User @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUserPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });

        expect(response.status(), 'Create user should return 201').toBe(201);

        // The API's contract for this call is { id } only
        const created = await response.json();

        expect(typeof created.id, 'A generated user id should be returned').toBe('number');
        expect(created.id, 'Generated user id should be positive').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // PUT - Update User
    // ---------------------------------------------------------

    test('PUT - Update User @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUserUpdatePayload();
        const url = `${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(USER_ID))}`;

        const response = await request.put(url, { data: payload });

        expect(response.status(), 'Update user should return 200').toBe(200);

        const updated = await response.json();

        expect(updated, 'Response should contain the updated values').toMatchObject(payload);
        expect(updated.username, 'Updated username should carry the "updated-" prefix').toMatch(/^updated-/);
    });

    // ---------------------------------------------------------
    // DELETE - Delete User
    // ---------------------------------------------------------

    test('DELETE - Delete User @master @regression @api', async ({ request }) => {

        const url = `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(USER_ID))}`;

        const response = await request.delete(url);

        expect(response.status(), 'Delete user should return 200').toBe(200);

        // The API returns the deleted user
        const deleted = await response.json();

        expect(deleted.id, 'Deleted user id should match the requested id').toBe(USER_ID);
    });
});
