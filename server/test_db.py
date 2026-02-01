import pytest
import asyncpg
from db import DATABASE_URL

@pytest.mark.asyncio
async def test_connection():
    pool = await asyncpg.create_pool(dsn=DATABASE_URL, min_size=1, max_size=1)
    try:
        async with pool.acquire() as conn:
            value = await conn.fetchval("SELECT 1")
            print("DB OK:", value)
            assert value == 1
    finally:
        await pool.close()