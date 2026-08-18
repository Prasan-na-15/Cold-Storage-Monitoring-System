import pandas as pd
import random

random.seed(42)

products = {

    "Milk": {
        "ideal_temp": (0, 4),
        "max_days": 7
    },

    "Fish": {
        "ideal_temp": (-2, 2),
        "max_days": 5
    },

    "Chicken": {
        "ideal_temp": (0, 4),
        "max_days": 6
    },

    "Butter": {
        "ideal_temp": (2, 6),
        "max_days": 30
    },

    "Cheese": {
        "ideal_temp": (2, 6),
        "max_days": 45
    },

    "Yogurt": {
        "ideal_temp": (2, 5),
        "max_days": 14
    },

    "IceCream": {
        "ideal_temp": (-25, -18),
        "max_days": 180
    },

    "Eggs": {
        "ideal_temp": (2, 5),
        "max_days": 30
    },

    "Apple": {
        "ideal_temp": (0, 4),
        "max_days": 60
    },

    "Banana": {
        "ideal_temp": (12, 15),
        "max_days": 10
    },

    "Tomato": {
        "ideal_temp": (10, 15),
        "max_days": 14
    },

    "Medicine": {
        "ideal_temp": (2, 8),
        "max_days": 365
    }

}

rows = []

TOTAL_ROWS = 50000

for _ in range(TOTAL_ROWS):

    product = random.choice(list(products.keys()))

    info = products[product]

    temp = random.randint(-25, 20)

    humidity = random.randint(55, 98)

    door = random.choice(["Open", "Closed"])

    days = random.randint(0, info["max_days"] + 20)

    spoilage_score = 0

    if temp < info["ideal_temp"][0]:
        spoilage_score += 25

    if temp > info["ideal_temp"][1]:
        spoilage_score += 35

    if humidity > 85:
        spoilage_score += 20

    if door == "Open":
        spoilage_score += 15

    if days > info["max_days"]:
        spoilage_score += 45

    spoilage = 1 if spoilage_score >= 45 else 0

    rows.append({

        "Temperature": temp,

        "Humidity": humidity,

        "DoorStatus": door,

        "ProductType": product,

        "DaysStored": days,

        "Spoilage": spoilage

    })

df = pd.DataFrame(rows)

df.to_csv("dataset/cold_storage_dataset.csv", index=False)

print("Dataset generated successfully!")

print(df.head())

print()

print("Total Rows:", len(df))