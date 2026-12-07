import pandas as pd
import json
from pathlib import Path

base = Path(__file__).resolve().parent

# Read dataset
df = pd.read_parquet(base / "lgd_villages.parquet")

# Filter Madhya Pradesh
mp = df[df["state_code"].astype(str) == "23"]

locationData = {
    "Madhya Pradesh": {}
}

# District-wise villages
for district, group in mp.groupby("district_name"):

    villages = sorted(
        group["village_name"]
        .dropna()
        .unique()
        .tolist()
    )

    locationData["Madhya Pradesh"][district] = villages

# Generate JavaScript file
output = base.parent / "src/data/locationData.js"

output.parent.mkdir(parents=True, exist_ok=True)

with open(output, "w", encoding="utf-8") as file:

    file.write("export const locationData = ")

    json.dump(
        locationData,
        file,
        indent=2,
        ensure_ascii=False
    )

    file.write(";\n")

print("File generated successfully!")
print("Total Districts:", mp["district_name"].nunique())
print("Total Village Records:", len(mp))