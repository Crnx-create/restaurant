import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

menu_items = [
    # Appetizers
    {
        "id": "app-001",
        "name": "Crispy Spring Rolls",
        "description": "Golden fried spring rolls filled with vegetables and served with sweet chili sauce",
        "price": 8.99,
        "category": "Appetizers",
        "image_url": "https://images.unsplash.com/photo-1527751171053-6ac5ec50000b",
        "available": True
    },
    {
        "id": "app-002",
        "name": "Truffle Bruschetta",
        "description": "Toasted bread topped with fresh tomatoes, basil, and truffle oil",
        "price": 12.99,
        "category": "Appetizers",
        "image_url": "https://images.unsplash.com/photo-1577906096429-f73c2c312435",
        "available": True
    },
    {
        "id": "app-003",
        "name": "Sushi Sampler",
        "description": "Assorted fresh sushi rolls with wasabi and pickled ginger",
        "price": 15.99,
        "category": "Appetizers",
        "image_url": "https://images.pexels.com/photos/1893561/pexels-photo-1893561.jpeg",
        "available": True
    },
    
    # Main Course
    {
        "id": "main-001",
        "name": "BBQ Ribs Platter",
        "description": "Tender slow-cooked ribs glazed with our signature BBQ sauce",
        "price": 24.99,
        "category": "Main Course",
        "image_url": "https://images.unsplash.com/photo-1550367363-ea12860cc124",
        "available": True
    },
    {
        "id": "main-002",
        "name": "Gourmet Burger",
        "description": "Premium beef patty with cheese, bacon, and crispy fries",
        "price": 16.99,
        "category": "Main Course",
        "image_url": "https://images.unsplash.com/photo-1502998070258-dc1338445ac2",
        "available": True
    },
    {
        "id": "main-003",
        "name": "Grilled Salmon",
        "description": "Fresh Atlantic salmon with roasted vegetables and lemon butter",
        "price": 26.99,
        "category": "Main Course",
        "image_url": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        "available": True
    },
    {
        "id": "main-004",
        "name": "Pasta Carbonara",
        "description": "Creamy pasta with bacon, parmesan, and black pepper",
        "price": 18.99,
        "category": "Main Course",
        "image_url": "https://images.unsplash.com/photo-1651440204227-a9a5b9d19712",
        "available": True
    },
    
    # Desserts
    {
        "id": "des-001",
        "name": "Berry Tart",
        "description": "Fresh mixed berries on a buttery pastry with vanilla cream",
        "price": 9.99,
        "category": "Desserts",
        "image_url": "https://images.unsplash.com/photo-1702742322469-36315505728f",
        "available": True
    },
    {
        "id": "des-002",
        "name": "Artisan Ice Cream",
        "description": "House-made ice cream with chocolate drizzle and wafer",
        "price": 7.99,
        "category": "Desserts",
        "image_url": "https://images.unsplash.com/photo-1551024506-0bccd828d307",
        "available": True
    },
    {
        "id": "des-003",
        "name": "Chocolate Lava Cake",
        "description": "Warm chocolate cake with a molten center, served with vanilla ice cream",
        "price": 10.99,
        "category": "Desserts",
        "image_url": "https://images.unsplash.com/photo-1624353365286-3f8d62daad51",
        "available": True
    },
    
    # Beverages
    {
        "id": "bev-001",
        "name": "Fresh Lemonade",
        "description": "Homemade lemonade with fresh mint and citrus slices",
        "price": 4.99,
        "category": "Beverages",
        "image_url": "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e",
        "available": True
    },
    {
        "id": "bev-002",
        "name": "Iced Green Tea",
        "description": "Refreshing iced green tea with honey and lemon",
        "price": 4.49,
        "category": "Beverages",
        "image_url": "https://images.unsplash.com/photo-1499638673689-79a0b5115d87",
        "available": True
    },
    {
        "id": "bev-003",
        "name": "Specialty Coffee",
        "description": "Premium espresso blend with your choice of milk",
        "price": 5.99,
        "category": "Beverages",
        "image_url": "https://images.pexels.com/photos/3020919/pexels-photo-3020919.jpeg",
        "available": True
    }
]

async def seed_database():
    # Clear existing menu items
    await db.menu_items.delete_many({})
    
    # Insert new menu items
    await db.menu_items.insert_many(menu_items)
    
    print(f"Successfully seeded {len(menu_items)} menu items!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
