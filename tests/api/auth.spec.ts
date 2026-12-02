/**
 * FakeStore API - Authentication (Scenarios 1-2)
 *
 * Tags: @master @sanity / @regression @api
 */

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../fakestore/utils/dataGenerator';

dotenv.config();

test.describe('Auth API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.FAKESTORE_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.FAKESTORE_USERNAME as string;
    const PASSWORD = process.env.FAKESTORE_PASSWORD as string;

    // ---------------------------------------------------------
    // POST - Successful Login
    // ---------------------------------------------------------

    test('POST - Login with valid credentials @master @sanity @api', async ({ request }) => {

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD },
        });

        expect(response.status(), 'Valid login should return 201').toBe(201);

        const responseBody = await response.json();

        expect(responseBody, 'Response should contain a token').toHaveProperty('token');
        expect(typeof responseBody.token, 'Token should be a string').toBe('string');
        expect(responseBody.token.length, 'Token should not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // POST - Invalid Login
    // ---------------------------------------------------------

    test('POST - Login with invalid credentials @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateInvalidLoginPayload();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, { data: payload });

        expect(response.status(), 'Invalid login should return 401').toBe(401);

        // The API returns the error as plain text, not JSON
        const responseText = await response.text();

        expect(responseText, 'Error message should match').toBe('username or password is incorrect');
    });
});
