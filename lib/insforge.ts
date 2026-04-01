import { createClient } from '@insforge/sdk';

const baseUrl = 'https://8ba7ea7y.eu-central.insforge.app';
const anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjI5MzN9.gzuUdes4H7A_GtC26l_qh1l-fa6gDRIMY3lE0v2LEFA';

export const insforge = createClient({
    baseUrl,
    anonKey,
});
