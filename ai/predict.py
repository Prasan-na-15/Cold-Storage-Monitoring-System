import sys
import json
import os
import joblib
import pandas as pd


# ============================================================
# LOAD MODEL
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model = joblib.load(
    os.path.join(BASE_DIR, "models", "model.pkl")
)

product_encoder = joblib.load(
    os.path.join(BASE_DIR, "models", "product_encoder.pkl")
)

door_encoder = joblib.load(
    os.path.join(BASE_DIR, "models", "door_encoder.pkl")
)


# ============================================================
# PRODUCT SHELF LIFE
# ============================================================

SHELF_LIFE = {
    "Milk": 7,
    "Fish": 5,
    "Chicken": 6,
    "Butter": 30,
    "Cheese": 45,
    "Yogurt": 14,
    "IceCream": 180,
    "Eggs": 30,
    "Apple": 60,
    "Banana": 10,
    "Tomato": 14,
    "Medicine": 365
}


# ============================================================
# READ INPUT FROM SPRING BOOT
# ============================================================

if len(sys.argv) < 6:

    print(json.dumps({
        "spoilageRisk": 0,
        "riskLevel": "LOW",
        "remainingShelfLife": 0,
        "recommendations": [
            "Invalid prediction input."
        ]
    }))

    sys.exit(1)


product = sys.argv[1].strip()

temperature = float(sys.argv[2])

humidity = float(sys.argv[3])

door_status = sys.argv[4].strip().capitalize()

days_stored = int(sys.argv[5])


# ============================================================
# NORMALIZE PRODUCT NAME
# ============================================================

# Makes "milk", "MILK", "Milk" all become "Milk"

product_lookup = {
    key.lower(): key
    for key in SHELF_LIFE.keys()
}

product = product_lookup.get(
    product.lower(),
    product
)


# ============================================================
# CHECK PRODUCT
# ============================================================

if product not in SHELF_LIFE:

    print(json.dumps({
        "spoilageRisk": 0,
        "riskLevel": "UNKNOWN",
        "remainingShelfLife": 0,
        "recommendations": [
            f"Product '{product}' is not available in the trained dataset."
        ]
    }))

    sys.exit(0)


# ============================================================
# CHECK DOOR STATUS
# ============================================================

if door_status not in door_encoder.classes_:

    # Try common capitalization

    possible_status = None

    for value in door_encoder.classes_:

        if str(value).lower() == door_status.lower():

            possible_status = value
            break

    if possible_status is not None:

        door_status = possible_status

    else:

        door_status = door_encoder.classes_[0]


# ============================================================
# ENCODE INPUT
# ============================================================

product_encoded = product_encoder.transform(
    [product]
)[0]

door_encoded = door_encoder.transform(
    [door_status]
)[0]


# ============================================================
# PREPARE DATA FOR ML MODEL
# ============================================================

input_data = pd.DataFrame({

    "Temperature": [temperature],

    "Humidity": [humidity],

    "DoorStatus": [door_encoded],

    "ProductType": [product_encoded],

    "DaysStored": [days_stored]

})


# ============================================================
# EXISTING ML MODEL
# ============================================================

probability = model.predict_proba(
    input_data
)[0]


ai_risk = int(
    probability[1] * 100
)


# ============================================================
# PRODUCT SHELF LIFE
# ============================================================

max_days = SHELF_LIFE[product]

remaining_days = max(
    0,
    max_days - days_stored
)


# ============================================================
# SHELF-LIFE PROGRESS
# ============================================================

if max_days > 0:

    shelf_life_used = (
        days_stored / max_days
    )

else:

    shelf_life_used = 0


shelf_life_used = max(
    0,
    min(
        shelf_life_used,
        1
    )
)


# ============================================================
# AGE-BASED RISK
# ============================================================

"""
The closer the product gets to the end of
its expected shelf life, the more the risk rises.

This is NOT a fixed +5% per day.

Instead it depends on the percentage
of shelf life already consumed.

Examples:

Milk:
7 day shelf life

Day 1 -> small aging effect
Day 4 -> moderate aging effect
Day 6 -> strong aging effect
Day 7 -> critical

Cheese:
45 day shelf life

Day 1 -> tiny aging effect
Day 20 -> moderate aging effect
Day 40 -> strong aging effect
Day 45 -> critical
"""


if shelf_life_used < 0.25:

    aging_risk = int(
        shelf_life_used * 10
    )

elif shelf_life_used < 0.50:

    aging_risk = int(
        3 + shelf_life_used * 15
    )

elif shelf_life_used < 0.75:

    aging_risk = int(
        10 + shelf_life_used * 20
    )

elif shelf_life_used < 1.0:

    aging_risk = int(
        25 + shelf_life_used * 30
    )

else:

    aging_risk = 50


# ============================================================
# ENVIRONMENTAL RISK
# ============================================================

environment_risk = 0


# ------------------------------------------------------------
# Temperature
# ------------------------------------------------------------

if temperature > 8:

    environment_risk += 15

elif temperature > 5:

    environment_risk += 5


# ------------------------------------------------------------
# Humidity
# ------------------------------------------------------------

if humidity > 85:

    environment_risk += 10

elif humidity > 75:

    environment_risk += 5


# ------------------------------------------------------------
# Door
# ------------------------------------------------------------

if door_status.lower() == "open":

    environment_risk += 10


# ============================================================
# FINAL RISK
# ============================================================

"""
The trained ML model remains the main prediction.

Then we add:

1. Product-specific shelf-life aging
2. Environmental conditions

This makes the system respond realistically
without retraining the model.
"""

risk = (
    ai_risk
    + aging_risk
    + environment_risk
)


# ============================================================
# SPECIAL CASES
# ============================================================

# Minimum visible risk

if risk < 5:

    risk = 5


# Product has reached shelf-life limit

if days_stored >= max_days:

    risk = max(
        risk,
        90
    )


# Product has exceeded shelf life

if days_stored > max_days:

    risk = 100


# Never exceed 100

risk = min(
    risk,
    100
)


# ============================================================
# RISK LEVEL
# ============================================================

if risk < 30:

    risk_level = "LOW"

elif risk < 70:

    risk_level = "MEDIUM"

else:

    risk_level = "HIGH"


# ============================================================
# RECOMMENDATIONS
# ============================================================

recommendations = []


# Temperature

if temperature > 8:

    recommendations.append(
        "Reduce storage temperature immediately."
    )

elif temperature > 5:

    recommendations.append(
        "Monitor storage temperature closely."
    )


# Humidity

if humidity > 85:

    recommendations.append(
        "Reduce humidity below 85%."
    )

elif humidity > 75:

    recommendations.append(
        "Monitor humidity levels."
    )


# Door

if door_status.lower() == "open":

    recommendations.append(
        "Keep the cold storage door closed."
    )


# Shelf life

if remaining_days == 0:

    recommendations.append(
        "Product has reached or exceeded its expected shelf life."
    )

elif remaining_days <= 2:

    recommendations.append(
        "Dispatch product within 48 hours."
    )

elif remaining_days <= 5:

    recommendations.append(
        "Product is approaching the end of its shelf life."
    )


# High risk

if risk >= 80:

    recommendations.append(
        "High spoilage risk. Immediate inspection recommended."
    )


# Good conditions

if len(recommendations) == 0:

    recommendations.append(
        "Storage conditions are good."
    )


# ============================================================
# FINAL JSON
# ============================================================

result = {

    "spoilageRisk": risk,

    "riskLevel": risk_level,

    "remainingShelfLife": remaining_days,

    "recommendations": recommendations

}


# ============================================================
# OUTPUT ONLY JSON
# ============================================================

print(
    json.dumps(result)
)