import os
import joblib
import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score

# ----------------------------
# Create models folder
# ----------------------------

os.makedirs("models", exist_ok=True)

# ----------------------------
# Load Dataset
# ----------------------------

df = pd.read_csv("dataset/cold_storage_dataset.csv")

# ----------------------------
# Encode Product Type
# ----------------------------

product_encoder = LabelEncoder()

df["ProductType"] = product_encoder.fit_transform(df["ProductType"])

# ----------------------------
# Encode Door Status
# ----------------------------

door_encoder = LabelEncoder()

df["DoorStatus"] = door_encoder.fit_transform(df["DoorStatus"])

# ----------------------------
# Features & Target
# ----------------------------

X = df[[
    "Temperature",
    "Humidity",
    "DoorStatus",
    "ProductType",
    "DaysStored"
]]

y = df["Spoilage"]

# ----------------------------
# Split Dataset
# ----------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# ----------------------------
# Train Model
# ----------------------------

model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# ----------------------------
# Test Accuracy
# ----------------------------

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("\n=============================")
print("MODEL TRAINED SUCCESSFULLY")
print("=============================")

print(f"Accuracy : {accuracy * 100:.2f}%")

# ----------------------------
# Save Model
# ----------------------------

joblib.dump(model, "models/model.pkl")

joblib.dump(product_encoder, "models/product_encoder.pkl")

joblib.dump(door_encoder, "models/door_encoder.pkl")

print("\nSaved:")

print("✔ model.pkl")

print("✔ product_encoder.pkl")

print("✔ door_encoder.pkl")