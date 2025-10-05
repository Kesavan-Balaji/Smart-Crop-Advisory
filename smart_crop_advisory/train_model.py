import os
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import pickle

CSV_PATH = 'Crop_recommendation.csv'
MODEL_DIR = 'model'
MODEL_PATH = os.path.join(MODEL_DIR, 'crop_model.pkl')

# 1) Load CSV
df = pd.read_csv(CSV_PATH)
print(f"Loaded {len(df)} rows — columns: {list(df.columns)}")

# 2) Detect target column (robust)
if 'label' in df.columns:
    target_col = 'label'
elif 'crop' in df.columns:
    target_col = 'crop'
else:
    target_col = df.columns[-1]
    print(f"Warning: using last column '{target_col}' as target (no 'label' or 'crop' found)")

# 3) Required feature columns
features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
missing = [c for c in features if c not in df.columns]
if missing:
    raise SystemExit(f"Missing required feature columns in CSV: {missing}")

# 4) Drop rows with missing values in features/target
before = len(df)
df = df.dropna(subset=features + [target_col])
after = len(df)
print(f"Dropped {before - after} rows with missing values; {after} rows remain.")

# 5) Split X, y
X = df[features]
y = df[target_col]

# 6) Train/test split (stratify if possible)
try:
    stratify = y if len(y.unique()) > 1 and len(y) >= 2 * len(y.unique()) else None
except Exception:
    stratify = None

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=stratify
)
print(f"Train rows: {len(X_train)}, Test rows: {len(X_test)}")

# 7) Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
print("Training finished.")

# 8) Evaluate
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print("Classification report:")
print(classification_report(y_test, y_pred))

# 9) Save model
os.makedirs(MODEL_DIR, exist_ok=True)
with open(MODEL_PATH, 'wb') as f:
    pickle.dump(model, f)
print(f"Model saved to: {MODEL_PATH}")
